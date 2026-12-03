const request = require('supertest')
const app = require('../../app')
const { resetTestDB } = require('./config')

describe('Child Endpoints', () => {
    let api
    beforeEach(async () => {
        await resetTestDB()     
    })    

    beforeAll(() => {
        api = app.listen(5000, () => {
            console.log('Test server running on the port 5000')
        })      
    })
    afterAll((done) => {
        console.log('Gracefully stopping the test server')
        api.close(done)
    })         


    describe('POST /:userId/create', () => {
        it('should respond to POST /:userId/create with the user successfully registering their child with their name and their date of birth', async () => {
            const userId = 1 
            const newChild = {
                first_name: 'Salman',
                additional_information: 'He is the goat'
            }

            const res = await request(api)
                .post(`/children/${userId}/create`) 
                .send(newChild)
            console.log(res.body)
            expect(res.statusCode).toBe(201)
            expect(res.body).toMatchObject({
                firstName: 'Salman',
                additionalInformation: 'He is the goat',
                userId: '1',
                dob: null
            })
            expect(res.body).toHaveProperty('id')
        })
        it('should return 400 when the user does not exist', async () => {
            const res = await request(api)
                .post('/children/9999/create')
                .send({ first_name: 'Salman' })

            expect(res.statusCode).toBe(400)
            expect(res.body).toHaveProperty('error') 
        })
        it('should allow a user to register more than one child', async () => {
            const first = await request(api)
                .post('/children/1/create')
                .send({ first_name: 'Salman' })
            const second = await request(api)
                .post('/children/1/create')
                .send({ first_name: 'Amir' })

            expect(first.statusCode).toBe(201)
            expect(second.statusCode).toBe(201)
            expect(second.body.id).not.toBe(first.body.id)
            expect(second.body.userId).toBe('1')
        })
    })


    describe('POST /:childId/preferences', () => {
        let childId

        beforeEach(async () => {
            const res = await request(api)
                .post('/children/1/create')
                .send({ first_name: 'Salman' })

            childId = res.body.id
        })

        it('should register the preferences for a child', async () => {
            const preferences = {
                needs_quiet_environment: true,
                needs_low_sensory_environment: true,
                needs_step_free_access: false,
                needs_trained_staff: true,
                needs_communication_support: false,
                prefers_small_group: true
            }

            const res = await request(api)
                .post(`/children/${childId}/preferences`) 
                .send(preferences)

            expect(res.statusCode).toBe(201)
            expect(res.body).toMatchObject({
                child_id: childId,
                ...preferences
            })
        })
        it('should default any missing preferences to false', async () => {
            const res = await request(api)
                .post(`/children/${childId}/preferences`)
                .send({ needs_quiet_environment: true })

            expect(res.statusCode).toBe(201)
            expect(res.body).toMatchObject({
                child_id: childId,
                needs_quiet_environment: true,
                needs_low_sensory_environment: false,
                needs_step_free_access: false,
                needs_trained_staff: false,
                needs_communication_support: false,
                prefers_small_group: false
            })
        })
        it('should return 400 when preferences already exist for the child', async () => {
        await request(api)
            .post(`/children/${childId}/preferences`)
            .send({ needs_quiet_environment: true })

        const res = await request(api)
            .post(`/children/${childId}/preferences`)
            .send({ needs_quiet_environment: false })

        expect(res.statusCode).toBe(400)
        expect(res.body).toHaveProperty('error') 
        })
        it('should return 400 when the child does not exist', async () => {
            const res = await request(api)
                .post('/children/9999/preferences')
                .send({ needs_quiet_environment: true })

            expect(res.statusCode).toBe(400)
            expect(res.body).toHaveProperty('error') 
        })
    })

    describe('PATCH /:childId/preferences', () => {
        let childId

        beforeEach(async () => {
            const childRes = await request(api)
                .post('/children/1/create')
                .send({ first_name: 'Salman' })

            childId = childRes.body.id

            await request(api)
                .post(`/children/${childId}/preferences`)
                .send({
                    needs_quiet_environment: true,
                    needs_low_sensory_environment: true,
                    needs_step_free_access: false,
                    needs_trained_staff: false,
                    needs_communication_support: false,
                    prefers_small_group: false
                })
        })

        it('should update the preferences for a child', async () => {
            const updated = {
                needs_quiet_environment: false,
                needs_low_sensory_environment: false,
                needs_step_free_access: true,
                needs_trained_staff: true,
                needs_communication_support: true,
                prefers_small_group: true
            }

            const res = await request(api)
                .patch(`/children/${childId}/preferences`)
                .send(updated)

            expect(res.statusCode).toBe(200)
            expect(res.body).toMatchObject({
                child_id: childId,
                ...updated
            })
        })

        it('should reset any preferences left out of the body to false', async () => {
            const res = await request(api)
                .patch(`/children/${childId}/preferences`)
                .send({ needs_step_free_access: true })

            expect(res.statusCode).toBe(200)
            expect(res.body).toMatchObject({
                needs_step_free_access: true,
                needs_quiet_environment: false,       
                needs_low_sensory_environment: false  
            })
        })

        it('should return 400 when the child has no preferences yet', async () => {
            const noPrefs = await request(api)
                .post('/children/1/create')
                .send({ first_name: 'Amir' })

            const res = await request(api)
                .patch(`/children/${noPrefs.body.id}/preferences`)
                .send({ needs_quiet_environment: true })

            expect(res.statusCode).toBe(400)
            expect(res.body).toEqual({ error: 'Unable to locate child preferences.' })
        })

        it('should return 400 when the child does not exist', async () => {
            const res = await request(api)
                .patch('/children/9999/preferences')
                .send({ needs_quiet_environment: true })

            expect(res.statusCode).toBe(400)
            expect(res.body).toEqual({ error: 'Unable to locate child preferences.' })
        })
    })




})