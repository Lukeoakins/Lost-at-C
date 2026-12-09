const chatbotController = require('../../../controllers/chatbot')
const Chatbot = require('../../../models/Chatbot')

jest.mock('../../../database/connect', () => ({ query: jest.fn() }))
jest.mock('../../../models/Chatbot')

const mockRes = () => {
  const res = {}
  res.status = jest.fn().mockReturnValue(res)
  res.json = jest.fn().mockReturnValue(res)
  return res
}

beforeEach(() => {
  jest.spyOn(console, 'error').mockImplementation(() => {})
})

afterEach(() => jest.resetAllMocks())

describe('chat', () => {
  it('returns 200 and the chatbot result for a valid question', async () => {
    const result = {
      answer: 'Swimming may be suitable.',
      activities: [{ activity_id: 1, name: 'Swimming' }]
    }
    Chatbot.askQuestion.mockResolvedValueOnce(result)
    const res = mockRes()

    await chatbotController.chat({ body: { question: 'What activities are available?' } }, res)

    expect(Chatbot.askQuestion).toHaveBeenCalledWith('What activities are available?')
    expect(res.status).toHaveBeenCalledWith(200)
    expect(res.json).toHaveBeenCalledWith(result)
  })

  it.each([
    [undefined],
    [''],
    ['   '],
    [123],
    [null]
  ])('returns 400 if the question is missing or invalid (%s)', async (question) => {
    const res = mockRes()

    await chatbotController.chat({ body: { question } }, res)

    expect(Chatbot.askQuestion).not.toHaveBeenCalled()
    expect(res.status).toHaveBeenCalledWith(400)
    expect(res.json).toHaveBeenCalledWith({ error: 'A question is required' })
  })

  it('returns 500 if the chatbot fails', async () => {
    Chatbot.askQuestion.mockRejectedValueOnce(new Error('Chatbot error'))
    const res = mockRes()

    await chatbotController.chat({ body: { question: 'What activities are available?' } }, res)

    expect(Chatbot.askQuestion).toHaveBeenCalledWith('What activities are available?')
    expect(res.status).toHaveBeenCalledWith(500)
    expect(res.json).toHaveBeenCalledWith({
      error: 'Something went wrong with the chatbot'
    })
  })
})