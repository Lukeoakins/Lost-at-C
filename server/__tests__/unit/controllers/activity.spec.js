const activityController = require('../../../controllers/activity')
const Activity = require('../../../models/Activity')

jest.mock('../../../database/connect', () => ({ query: jest.fn() }))
jest.mock('../../../models/Activity')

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

describe('getAllActivities', () => {
  it('returns 200 and all activities', async () => {
    const activities = [{ activity_id: 1, activity_name: 'Swimming' }]
    Activity.getAllActivities.mockResolvedValueOnce(activities)
    const res = mockRes()

    await activityController.getAllActivities({}, res)

    expect(Activity.getAllActivities).toHaveBeenCalledTimes(1)
    expect(res.status).toHaveBeenCalledWith(200)
    expect(res.json).toHaveBeenCalledWith({ activities })
  })

  it('returns 500 if retrieving activities fails', async () => {
    Activity.getAllActivities.mockRejectedValueOnce(new Error('Database error'))
    const res = mockRes()

    await activityController.getAllActivities({}, res)

    expect(res.status).toHaveBeenCalledWith(500)
    expect(res.json).toHaveBeenCalledWith({ error: 'Error retrieving activities' })
  })
})

describe('getActivityById', () => {
  it('returns 200 and the activity for a valid ID', async () => {
    const activity = { activity_id: 1, activity_name: 'Swimming' }
    Activity.getActivityById.mockResolvedValueOnce([activity])
    const res = mockRes()

    await activityController.getActivityById({ params: { activityId: '1' } }, res)

    expect(Activity.getActivityById).toHaveBeenCalledWith('1')
    expect(res.status).toHaveBeenCalledWith(200)
    expect(res.json).toHaveBeenCalledWith({ activity })
  })


  it('returns 404 if the activity is not found', async () => {
    Activity.getActivityById.mockResolvedValueOnce([])
    const res = mockRes()

    await activityController.getActivityById({ params: { activityId: '99' } }, res)

    expect(Activity.getActivityById).toHaveBeenCalledWith('99')
    expect(res.status).toHaveBeenCalledWith(404)
    expect(res.json).toHaveBeenCalledWith({ error: 'Activity not found' })
  })

  it('returns 500 if retrieving the activity fails', async () => {
    Activity.getActivityById.mockRejectedValueOnce(new Error('Database error'))
    const res = mockRes()

    await activityController.getActivityById({ params: { activityId: '1' } }, res)

    expect(res.status).toHaveBeenCalledWith(500)
    expect(res.json).toHaveBeenCalledWith({ error: 'Error retrieving activity' })
  })
})