const childController = require('../../../controllers/child')
const Child = require('../../../models/Child')

jest.mock('../../../database/connect', () => ({ query: jest.fn() }))
jest.mock('../../../models/Child')

const mockRes = () => {
  const res = {}
  res.status = jest.fn().mockReturnValue(res)
  res.json = jest.fn().mockReturnValue(res)
  return res
}

afterEach(() => jest.resetAllMocks())

describe('createChild', () => {
  it('adds user_id from the URL and returns 201', async () => {
    Child.create.mockResolvedValueOnce({ id: 1 })
    const res = mockRes()

    await childController.createChild(
      { params: { userId: '5' }, body: { first_name: 'Sam', dob: '2018-01-01' } }, res
    )

    expect(Child.create).toHaveBeenCalledWith({ first_name: 'Sam', dob: '2018-01-01', user_id: '5' })
    expect(res.status).toHaveBeenCalledWith(201)
    expect(res.json).toHaveBeenCalledWith({ id: 1 })
  })

  it('returns 400 if the model throws', async () => {
    Child.create.mockRejectedValueOnce(new Error('User ID is missing'))
    const res = mockRes()

    await childController.createChild({ params: {}, body: {} }, res)

    expect(res.status).toHaveBeenCalledWith(400)
    expect(res.json).toHaveBeenCalledWith({ error: 'User ID is missing' })
  })
})

describe('createChildPreference', () => {
  it('returns 201 and the result', async () => {
    Child.createChildPreference.mockResolvedValueOnce({ child_id: 3 })
    const res = mockRes()

    await childController.createChildPreference(
      { params: { childId: '3' }, body: { prefers_small_group: true } }, res
    )

    expect(Child.createChildPreference).toHaveBeenCalledWith('3', { prefers_small_group: true })
    expect(res.status).toHaveBeenCalledWith(201)
    expect(res.json).toHaveBeenCalledWith({ child_id: 3 })
  })

  it('returns 400 if the model throws', async () => {
    Child.createChildPreference.mockRejectedValueOnce(new Error('fail'))
    const res = mockRes()

    await childController.createChildPreference({ params: { childId: '3' }, body: {} }, res)

    expect(res.status).toHaveBeenCalledWith(400)
    expect(res.json).toHaveBeenCalledWith({ error: 'fail' })
  })
})

describe('updateChildPreference', () => {
  it('returns 200 and the result', async () => {
    Child.updateChildPreference.mockResolvedValueOnce({ child_id: 3 })
    const res = mockRes()

    await childController.updateChildPreference(
      { params: { childId: '3' }, body: { prefers_small_group: false } }, res
    )

    expect(Child.updateChildPreference).toHaveBeenCalledWith('3', { prefers_small_group: false })
    expect(res.status).toHaveBeenCalledWith(200)
    expect(res.json).toHaveBeenCalledWith({ child_id: 3 })
  })

  it('returns 400 if the model throws', async () => {
    Child.updateChildPreference.mockRejectedValueOnce(new Error('Unable to locate child preferences.'))
    const res = mockRes()

    await childController.updateChildPreference({ params: { childId: '9' }, body: {} }, res)

    expect(res.status).toHaveBeenCalledWith(400)
    expect(res.json).toHaveBeenCalledWith({ error: 'Unable to locate child preferences.' })
  })
})