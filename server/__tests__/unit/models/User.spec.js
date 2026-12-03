const User = require('../../../models/User')
const db = require('../../../database/connect')

jest.mock('../../../database/connect', () => ({ query: jest.fn() }))

const row = {
  user_id: 1,
  username: 'sam',
  password_hash: 'hash',
  date_of_birth: '1990-01-01'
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

describe('User.getOneById', () => {
  it('returns a User with mapped fields', async () => {
    db.query.mockResolvedValueOnce({ rows: [row] })
    const user = await User.getOneById(1)
    expect(user).toBeInstanceOf(User)
    expect(user.id).toBe(1)
    expect(user.username).toBe('sam')
    expect(user.password).toBe('hash')
    expect(user.dob).toBe('1990-01-01')
    expect(db.query.mock.calls[0][1]).toEqual([1])
  })

  it('throws when no user is found', async () => {
    db.query.mockResolvedValueOnce({ rows: [] })
    await expect(User.getOneById(99)).rejects.toThrow('Unable to locate user.')
  })
})

describe('User.getOneByUsername', () => {
  it('returns a User', async () => {
    db.query.mockResolvedValueOnce({ rows: [row] })
    const user = await User.getOneByUsername('sam')
    expect(user).toBeInstanceOf(User)
    expect(db.query.mock.calls[0][1]).toEqual(['sam'])
  })

  it('throws when no user is found', async () => {
    db.query.mockResolvedValueOnce({ rows: [] })
    await expect(User.getOneByUsername('nobody')).rejects.toThrow('Unable to locate user.')
  })
})

describe('User.create', () => {
  it.each([
    [{ password: 'pw', dob: '1990-01-01' }, 'Username is missing'],
    [{ username: 'sam', dob: '1990-01-01' }, 'Password is missing'],
    [{ username: 'sam', password: 'pw' }, 'Date of birth is missing']
  ])('throws on missing field %#', async (data, message) => {
    await expect(User.create(data)).rejects.toThrow(message)
    expect(db.query).not.toHaveBeenCalled()
  })

  it('creates and returns a User', async () => {
    db.query.mockResolvedValueOnce({ rows: [row] })
    const user = await User.create({ username: 'sam', password: 'hash', dob: '1990-01-01' })
    expect(user).toBeInstanceOf(User)
    expect(db.query.mock.calls[0][1]).toEqual(['sam', 'hash', '1990-01-01'])
  })
})

describe('User.createUserPreference', () => {
  it('defaults every preference to false', async () => {
    db.query.mockResolvedValueOnce({ rows: [{ user_id: 1 }] })
    const result = await User.createUserPreference(1, {})
    expect(result).toEqual({ user_id: 1 })
    expect(db.query.mock.calls[0][1]).toEqual([1, ...allFalse])
  })

  it('passes supplied preferences through', async () => {
    db.query.mockResolvedValueOnce({ rows: [{ user_id: 1 }] })
    await User.createUserPreference(1, prefs)
    expect(db.query.mock.calls[0][1]).toEqual([1, ...allTrue])
  })
})

describe('User.updateUserPreference', () => {
  it('returns the updated row', async () => {
    db.query.mockResolvedValueOnce({ rows: [{ user_id: 1 }] })
    const result = await User.updateUserPreference(1, prefs)
    expect(result).toEqual({ user_id: 1 })
    expect(db.query.mock.calls[0][1]).toEqual([1, ...allTrue])
  })

  it('throws when no preferences are found', async () => {
    db.query.mockResolvedValueOnce({ rows: [] })
    await expect(User.updateUserPreference(99, {})).rejects.toThrow('Unable to locate user preferences.')
  })
})