const userController = require('../../../controllers/user')
const User = require('../../../models/User')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

jest.mock('../../../database/connect', () => ({ query: jest.fn() }))
jest.mock('../../../models/User')
jest.mock('bcrypt')
jest.mock('jsonwebtoken')

const mockRes = () => {
  const res = {}
  res.status = jest.fn().mockReturnValue(res)
  res.json = jest.fn().mockReturnValue(res)
  res.send = jest.fn().mockReturnValue(res)
  return res
}

beforeEach(() => {
  jest.spyOn(console, 'log').mockImplementation(() => {})
})

afterEach(() => jest.resetAllMocks())

describe('register', () => {
  it('hashes the password, creates the user and returns 201', async () => {
    bcrypt.genSalt.mockResolvedValueOnce('salt')
    bcrypt.hash.mockResolvedValueOnce('hashed')
    User.create.mockResolvedValueOnce({ id: 1, username: 'sam' })
    const res = mockRes()

    await userController.register(
      { body: { username: 'sam', password: 'pw', dob: '1990-01-01' } }, res
    )

    expect(bcrypt.hash).toHaveBeenCalledWith('pw', 'salt')
    expect(User.create).toHaveBeenCalledWith({ username: 'sam', password: 'hashed', dob: '1990-01-01' })
    expect(res.status).toHaveBeenCalledWith(201)
    expect(res.send).toHaveBeenCalledWith({ id: 1, username: 'sam' })
  })

  it('returns 400 if creating the user fails', async () => {
    bcrypt.genSalt.mockResolvedValueOnce('salt')
    bcrypt.hash.mockResolvedValueOnce('hashed')
    User.create.mockRejectedValueOnce(new Error('Username is missing'))
    const res = mockRes()

    await userController.register({ body: { password: 'pw' } }, res)

    expect(res.status).toHaveBeenCalledWith(400)
    expect(res.json).toHaveBeenCalledWith({ error: 'Username is missing' })
  })
})

describe('login', () => {
  const user = { id: 1, username: 'sam', password: 'hashed' }

  it('returns 400 if username or password is missing', async () => {
    const res = mockRes()

    await userController.login({ body: { username: 'sam' } }, res)

    expect(res.status).toHaveBeenCalledWith(400)
    expect(res.json).toHaveBeenCalledWith({ error: 'Username and password are required' })
  })

  it('returns 401 if no user is returned', async () => {
    User.getOneByUsername.mockResolvedValueOnce(null)
    const res = mockRes()

    await userController.login({ body: { username: 'x', password: 'pw' } }, res)

    expect(res.status).toHaveBeenCalledWith(401)
    expect(res.json).toHaveBeenCalledWith({ error: 'Invalid username or password' })
  })

  it('returns 401 if the password does not match', async () => {
    User.getOneByUsername.mockResolvedValueOnce(user)
    bcrypt.compare.mockResolvedValueOnce(false)
    const res = mockRes()

    await userController.login({ body: { username: 'sam', password: 'wrong' } }, res)

    expect(res.status).toHaveBeenCalledWith(401)
    expect(res.json).toHaveBeenCalledWith({ error: 'Invalid username or password' })
  })

  it('returns 200 and a token on success', async () => {
    User.getOneByUsername.mockResolvedValueOnce(user)
    bcrypt.compare.mockResolvedValueOnce(true)
    jwt.sign.mockReturnValueOnce('token123')
    const res = mockRes()

    await userController.login({ body: { username: 'sam', password: 'pw' } }, res)

    expect(res.status).toHaveBeenCalledWith(200)
    expect(res.json).toHaveBeenCalledWith({
      token: 'token123',
      success: true,
      message: 'User authenticated successfully',
      user: { id: 1, username: 'sam' }
    })
  })

  it('returns 500 if the model throws', async () => {
    User.getOneByUsername.mockRejectedValueOnce(new Error('Unable to locate user.'))
    const res = mockRes()

    await userController.login({ body: { username: 'x', password: 'pw' } }, res)

    expect(res.status).toHaveBeenCalledWith(500)
    expect(res.json).toHaveBeenCalledWith({ error: 'Internal server error' })
  })
})

describe('getUserId', () => {
  it('returns 200 and the user id', async () => {
    User.getOneByUsername.mockResolvedValueOnce({ id: 7 })
    const res = mockRes()

    await userController.getUserId({ params: { username: 'sam' } }, res)

    expect(User.getOneByUsername).toHaveBeenCalledWith('sam')
    expect(res.status).toHaveBeenCalledWith(200)
    expect(res.json).toHaveBeenCalledWith({ user_id: 7 })
  })

  it('returns 404 if the user is not found', async () => {
    User.getOneByUsername.mockRejectedValueOnce(new Error('Unable to locate user.'))
    const res = mockRes()

    await userController.getUserId({ params: { username: 'x' } }, res)

    expect(res.status).toHaveBeenCalledWith(404)
    expect(res.json).toHaveBeenCalledWith({ error: 'Unable to locate user.' })
  })
})

describe('createUserPreference', () => {
  it('returns 201 and the result', async () => {
    User.createUserPreference.mockResolvedValueOnce({ user_id: 1 })
    const res = mockRes()

    await userController.createUserPreference(
      { params: { userId: '1' }, body: { needs_quiet_environment: true } }, res
    )

    expect(User.createUserPreference).toHaveBeenCalledWith('1', { needs_quiet_environment: true })
    expect(res.status).toHaveBeenCalledWith(201)
    expect(res.json).toHaveBeenCalledWith({ user_id: 1 })
  })

  it('returns 400 if the model throws', async () => {
    User.createUserPreference.mockRejectedValueOnce(new Error('fail'))
    const res = mockRes()

    await userController.createUserPreference({ params: { userId: '1' }, body: {} }, res)

    expect(res.status).toHaveBeenCalledWith(400)
    expect(res.json).toHaveBeenCalledWith({ error: 'fail' })
  })
})

describe('updateUserPreference', () => {
  it('returns 200 and the result', async () => {
    User.updateUserPreference.mockResolvedValueOnce({ user_id: 1 })
    const res = mockRes()

    await userController.updateUserPreference(
      { params: { userId: '1' }, body: { prefers_small_group: true } }, res
    )

    expect(User.updateUserPreference).toHaveBeenCalledWith('1', { prefers_small_group: true })
    expect(res.status).toHaveBeenCalledWith(200)
    expect(res.json).toHaveBeenCalledWith({ user_id: 1 })
  })

  it('returns 400 if the model throws', async () => {
    User.updateUserPreference.mockRejectedValueOnce(new Error('Unable to locate user preferences.'))
    const res = mockRes()

    await userController.updateUserPreference({ params: { userId: '9' }, body: {} }, res)

    expect(res.status).toHaveBeenCalledWith(400)
    expect(res.json).toHaveBeenCalledWith({ error: 'Unable to locate user preferences.' })
  })
})

describe('me', () => {
  it('returns 200 and the user', async () => {
    User.getOneById.mockResolvedValueOnce({ id: 1, username: 'sam', password: 'hashed' })
    const res = mockRes()

    await userController.me({ user: { id: 1 } }, res)

    expect(User.getOneById).toHaveBeenCalledWith(1)
    expect(res.status).toHaveBeenCalledWith(200)
    expect(res.json).toHaveBeenCalledWith({ user: { id: 1, username: 'sam' } })
  })

  it('returns 404 if the user is not found', async () => {
    User.getOneById.mockRejectedValueOnce(new Error('Unable to locate user.'))
    const res = mockRes()

    await userController.me({ user: { id: 99 } }, res)

    expect(res.status).toHaveBeenCalledWith(404)
    expect(res.json).toHaveBeenCalledWith({ error: 'User not found' })
  })
})