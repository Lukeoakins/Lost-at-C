const Child = require('../../../models/Child')
const db = require('../../../database/connect')

jest.mock('../../../database/connect', () => ({ query: jest.fn() }))

const row = {
  child_id: 1,
  user_id: 2,
  first_name: 'Sam',
  date_of_birth: '2018-01-01',
  additional_information: 'info'
}

const prefs = {
  needs_quiet_environment: true,
  needs_low_sensory_environment: true,
  needs_step_free_access: true,
  needs_trained_staff: true,
  needs_communication_support: true,
  prefers_small_group: true
}

const allFalse = [false, false, false, false, false, false]
const allTrue = [true, true, true, true, true, true]

afterEach(() => jest.resetAllMocks())

describe('Child.getOneById', () => {
  it('returns a Child with mapped fields', async () => {
    db.query.mockResolvedValueOnce({ rows: [row] })
    const child = await Child.getOneById(1)
    expect(child).toBeInstanceOf(Child)
    expect(child.id).toBe(1)
    expect(child.userId).toBe(2)
    expect(child.firstName).toBe('Sam')
    expect(child.dob).toBe('2018-01-01')
    expect(child.additionalInformation).toBe('info')
    expect(db.query.mock.calls[0][1]).toEqual([1])
  })

  it('throws when no child is found', async () => {
    db.query.mockResolvedValueOnce({ rows: [] })
    await expect(Child.getOneById(99)).rejects.toThrow('Unable to locate child.')
  })
})

describe('Child.getByUserId', () => {
  it('returns Child instances', async () => {
    db.query.mockResolvedValueOnce({ rows: [row, { ...row, child_id: 2 }] })
    const children = await Child.getByUserId(2)
    expect(children).toHaveLength(2)
    expect(children[0]).toBeInstanceOf(Child)
    expect(db.query.mock.calls[0][1]).toEqual([2])
  })

  it('returns an empty array when there are none', async () => {
    db.query.mockResolvedValueOnce({ rows: [] })
    expect(await Child.getByUserId(2)).toEqual([])
  })
})

describe('Child.create', () => {
  it.each([
    [{ first_name: 'Sam', dob: '2018-01-01' }, 'User ID is missing'],
    [{ user_id: 2, dob: '2018-01-01' }, "Child's first name is missing"],
    [{ user_id: 2, first_name: 'Sam' }, 'Date of birth is missing']
  ])('throws on missing field %#', async (data, message) => {
    await expect(Child.create(data)).rejects.toThrow(message)
    expect(db.query).not.toHaveBeenCalled()
  })

  it('creates a child and defaults additional information to null', async () => {
    db.query.mockResolvedValueOnce({ rows: [row] })
    const child = await Child.create({ user_id: 2, first_name: 'Sam', dob: '2018-01-01' })
    expect(child).toBeInstanceOf(Child)
    expect(db.query.mock.calls[0][1]).toEqual([2, 'Sam', '2018-01-01', null])
  })

  it('passes additional information when given', async () => {
    db.query.mockResolvedValueOnce({ rows: [row] })
    await Child.create({ user_id: 2, first_name: 'Sam', dob: '2018-01-01', additional_information: 'info' })
    expect(db.query.mock.calls[0][1]).toEqual([2, 'Sam', '2018-01-01', 'info'])
  })
})

describe('Child.update', () => {
  it('returns the updated Child', async () => {
    db.query.mockResolvedValueOnce({ rows: [row] })
    const child = await Child.update(1, { first_name: 'Sam', dob: '2018-01-01' })
    expect(child).toBeInstanceOf(Child)
    expect(db.query.mock.calls[0][1]).toEqual([1, 'Sam', '2018-01-01', null])
  })

  it('throws when no child is found', async () => {
    db.query.mockResolvedValueOnce({ rows: [] })
    await expect(Child.update(99, { first_name: 'x', dob: 'y' })).rejects.toThrow('Unable to locate child.')
  })
})

describe('Child.createChildPreference', () => {
  it('defaults every preference to false', async () => {
    db.query.mockResolvedValueOnce({ rows: [{ child_id: 1 }] })
    const result = await Child.createChildPreference(1, {})
    expect(result).toEqual({ child_id: 1 })
    expect(db.query.mock.calls[0][1]).toEqual([1, ...allFalse])
  })

  it('passes supplied preferences through', async () => {
    db.query.mockResolvedValueOnce({ rows: [{ child_id: 1 }] })
    await Child.createChildPreference(1, prefs)
    expect(db.query.mock.calls[0][1]).toEqual([1, ...allTrue])
  })
})

describe('Child.updateChildPreference', () => {
  it('returns the updated row', async () => {
    db.query.mockResolvedValueOnce({ rows: [{ child_id: 1 }] })
    const result = await Child.updateChildPreference(1, prefs)
    expect(result).toEqual({ child_id: 1 })
    expect(db.query.mock.calls[0][1]).toEqual([1, ...allTrue])
  })

  it('throws when no preferences are found', async () => {
    db.query.mockResolvedValueOnce({ rows: [] })
    await expect(Child.updateChildPreference(99, {})).rejects.toThrow('Unable to locate child preferences.')
  })
})