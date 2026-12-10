const Chatbot = require('../../../models/Chatbot')
const db = require('../../../database/connect')

jest.mock('../../../database/connect', () => ({ query: jest.fn() }))

beforeEach(() => {
  Chatbot.clientPromise = null
  Chatbot.extractorPromise = null
  Chatbot.docEmbeddingsPromise = null
})

afterEach(() => {
  jest.resetAllMocks()
})

describe('Chatbot.generateEmbeddings', () => {
  it('generates an embedding for each document', async () => {
    const extractor = jest.fn().mockResolvedValue({ data: [0.1, 0.2] })
    jest.spyOn(Chatbot, 'getExtractor').mockResolvedValue(extractor)

    const embeddings = await Chatbot.generateEmbeddings()

    expect(Chatbot.getExtractor).toHaveBeenCalledTimes(1)
    expect(extractor).toHaveBeenCalledTimes(Chatbot.documents.length)
    expect(extractor).toHaveBeenCalledWith(Chatbot.documents[0], {
      pooling: 'mean',
      normalize: true
    })
    expect(embeddings).toEqual(
      Chatbot.documents.map(() => [0.1, 0.2])
    )
  })
})

describe('Chatbot.getDocEmbeddings', () => {
  it('generates and caches document embeddings', async () => {
    const embeddings = [[0.1, 0.2]]
    const generateEmbeddings = jest
      .spyOn(Chatbot, 'generateEmbeddings')
      .mockResolvedValue(embeddings)

    const firstResult = await Chatbot.getDocEmbeddings()
    const secondResult = await Chatbot.getDocEmbeddings()

    expect(firstResult).toBe(embeddings)
    expect(secondResult).toBe(embeddings)
    expect(generateEmbeddings).toHaveBeenCalledTimes(1)
  })
})

describe('Chatbot.cosineSimilarity', () => {
  it('calculates cosine similarity between two embeddings', () => {
    expect(Chatbot.cosineSimilarity([1, 0], [1, 0])).toBe(1)
  })

  it('returns zero if either embedding has zero magnitude', () => {
    expect(Chatbot.cosineSimilarity([0, 0], [1, 1])).toBe(0)
    expect(Chatbot.cosineSimilarity([1, 1], [0, 0])).toBe(0)
  })
})

describe('Chatbot.getAllActivities', () => {
  it('returns all activity rows', async () => {
    const rows = [{ activity_id: 1, name: 'Swimming' }]
    db.query.mockResolvedValueOnce({ rows })

    const activities = await Chatbot.getAllActivities()

    expect(activities).toEqual(rows)
    expect(db.query).toHaveBeenCalledWith('SELECT * FROM activities')
  })

  it('returns an empty array when there are no activities', async () => {
    db.query.mockResolvedValueOnce({ rows: [] })

    expect(await Chatbot.getAllActivities()).toEqual([])
  })
})

describe('Chatbot.getActivitiesByLocation', () => {
  it('returns activities matching the location', async () => {
    const rows = [{ activity_id: 1, location: 'London' }]
    db.query.mockResolvedValueOnce({ rows })

    const activities = await Chatbot.getActivitiesByLocation('London')

    expect(activities).toEqual(rows)
    expect(db.query).toHaveBeenCalledWith(
      'SELECT * FROM activities WHERE location ILIKE $1',
      ['%London%']
    )
  })

  it('returns an empty array when no activities match', async () => {
    db.query.mockResolvedValueOnce({ rows: [] })

    expect(await Chatbot.getActivitiesByLocation('Nowhere')).toEqual([])
  })
})

describe('Chatbot.askQuestion', () => {
  const activities = [
    { activity_id: 1, name: 'Swimming' },
    { activity_id: 2, name: 'Art class' }
  ]

  const setupAskQuestion = (outputText) => {
    const extractor = jest.fn().mockResolvedValue({ data: [1, 0] })
    const client = {
      responses: {
        create: jest.fn().mockResolvedValue({ output_text: outputText })
      }
    }

    jest.spyOn(Chatbot, 'getExtractor').mockResolvedValue(extractor)
    jest.spyOn(Chatbot, 'getDocEmbeddings').mockResolvedValue([
      [1, 0],
      [0, 1]
    ])
    jest.spyOn(Chatbot, 'getAllActivities').mockResolvedValue(activities)
    jest.spyOn(Chatbot, 'getClient').mockResolvedValue(client)

    return { extractor, client }
  }

  it('returns the answer and matching recommended activities', async () => {
    const { extractor, client } = setupAskQuestion(
      JSON.stringify({
        answer: 'Swimming may be suitable.',
        activity_ids: [1, 999]
      })
    )

    const result = await Chatbot.askQuestion('What swimming activities are available?')

    expect(extractor).toHaveBeenCalledWith(
      'What swimming activities are available?',
      { pooling: 'mean', normalize: true }
    )
    expect(client.responses.create).toHaveBeenCalledTimes(1)
    expect(result).toEqual({
      answer: 'Swimming may be suitable.',
      activities: [activities[0]]
    })
  })

  it('returns no activities when the response contains invalid JSON', async () => {
    setupAskQuestion('This is not valid JSON')

    const result = await Chatbot.askQuestion('What activities are available?')

    expect(result).toEqual({
      answer: 'This is not valid JSON',
      activities: []
    })
  })

  it('returns no activities when the response has no activity IDs', async () => {
    setupAskQuestion(JSON.stringify({ answer: 'There are options.' }))

    const result = await Chatbot.askQuestion('What activities are available?')

    expect(result).toEqual({
      answer: 'There are options.',
      activities: []
    })
  })
})