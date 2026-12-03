const request = require('supertest')
const jwt = require('jsonwebtoken')
const app = require('../../app')
const { resetTestDB } = require('./config')

describe('User Endpoints', () => {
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

    describe('GET /me', () => {
        const makeToken = (payload = { id: 1 }, secret = process.env.JWT_SECRET, options = {}) =>
            jwt.sign(payload, secret, options)

        it('should return the logged-in user when given a valid token', async () => {
            const res = await request(app)
                .get('/users/me') 
                .set('Authorization', `Bearer ${makeToken()}`)

            expect(res.statusCode).toBe(200)
            expect(res.body.user).toMatchObject({ username: 'testparent' })
            expect(res.body.user).toHaveProperty('id')
        })
        it('should not expose the password hash', async () => {
            const res = await request(app)
                .get('/users/me')
                .set('Authorization', `Bearer ${makeToken()}`)

            expect(res.body.user).not.toHaveProperty('password_hash')
            expect(res.body.user).not.toHaveProperty('passwordHash')
        })
        it('should return 404 when the token is valid but the user no longer exists', async () => {
            const res = await request(app)
                .get('/users/me')
                .set('Authorization', `Bearer ${makeToken({ id: 9999 })}`)

            expect(res.statusCode).toBe(404)
            expect(res.body).toEqual({ error: 'User not found' })
        })
    })

    describe('GET /:username', () => {
        it('should respond to GET /:username with the user successfully logged into their account', async () => {
            const username = 'testparent'         
            const response = await request(api).get(`/users/${username}`)

            expect(response.status).toBe(200)
            expect(response.body).toHaveProperty('user_id', '1')
        })

        it('should return a 404 status code if username was not found', async () => {
            const notUsername = 'noUsername200'
            const response = await request(api).get(`/users/${notUsername}`)


            expect(response.status).toBe(404)
            expect(response.body.error).toBe('Unable to locate user.')

        })
    })

    describe('POST /register', () => {
        it('should respond to POST /register with a new user registering using a username and password', async () => {
            const newUsername = {
                username: "user3",
                password: "pass3"
                }
            const response = await request(api)
                .post(`/users/register`)
                .send(newUsername)

            expect(response.status).toBe(201)
            expect(response.body).toHaveProperty('username', 'user3')
            expect(response.body).toHaveProperty('password')
        })

        it('should return a 400 status code if the username OR password is not added', async () => {
            const incompleteRegistration = {
                username: 'user3'
            }
            const response = await request(api)
                .post(`/users/register`)
                .send(incompleteRegistration)

            expect(response.status).toBe(400)

        })

    })

    describe('POST /login', () => {
        const credentials = { username: 'user3', password: 'pass3' }

        beforeEach(async () => {
            await request(app)
                .post('/users/register')
                .send(credentials)
        })

        it('should log in with a valid username and password', async () => {
            const response = await request(app)
                .post('/users/login')
                .send(credentials)

            expect(response.status).toBe(200)
            expect(response.body).toHaveProperty('success', true)
            expect(response.body).toHaveProperty('message', 'User authenticated successfully')
            expect(response.body).toHaveProperty('token')
            expect(response.body.user).toMatchObject({ username: 'user3' })
            expect(response.body.user).toHaveProperty('id')
        })
        it('should not expose the password hash', async () => {
            const response = await request(app)
                .post('/users/login')
                .send(credentials)

            expect(response.body.user).not.toHaveProperty('password')
            expect(response.body.user).not.toHaveProperty('password_hash')
            expect(response.body).not.toHaveProperty('password_hash')
        })
        it('should return 401 for the wrong password', async () => {
            const response = await request(app)
                .post('/users/login')
                .send({ username: 'user3', password: 'wrong' })

            expect(response.status).toBe(401)
            expect(response.body).toEqual({ error: 'Invalid username or password' })
        })

        it('should return 400 when the password is missing', async () => {
            const response = await request(app)
                .post('/users/login')
                .send({ username: 'user3' })

            expect(response.status).toBe(400)
            expect(response.body).toEqual({ error: 'Username and password are required' })
        })

        it('should return 400 when the username is missing', async () => {
            const response = await request(app)
                .post('/users/login')
                .send({ password: 'pass3' })

            expect(response.status).toBe(400)
            expect(response.body).toEqual({ error: 'Username and password are required' })
        })
        
    })

    describe('POST /:userId/preferences', () => {
        it('should register the preferences for a user', async () => {
            const preferences = {
                needs_quiet_environment: true,
                needs_low_sensory_environment: true,
                needs_step_free_access: false,
                needs_trained_staff: true,
                needs_communication_support: false,
                prefers_small_group: true
            }

            const res = await request(app)
                .post('/users/1/preferences')
                .send(preferences)

            expect(res.statusCode).toBe(201)
            expect(res.body).toMatchObject({
                user_id: '1',
                ...preferences
            })
        })

        it('should default any missing preferences to false', async () => {
            const res = await request(app)
                .post('/users/1/preferences')
                .send({ needs_quiet_environment: true })

            expect(res.statusCode).toBe(201)
            expect(res.body).toMatchObject({
                user_id: '1',
                needs_quiet_environment: true,
                needs_low_sensory_environment: false,
                needs_step_free_access: false,
                needs_trained_staff: false,
                needs_communication_support: false,
                prefers_small_group: false
            })
        })

        it('should default every preference to false when the body is empty', async () => {
            const res = await request(app)
                .post('/users/1/preferences')
                .send({})

            expect(res.statusCode).toBe(201)
            expect(res.body.needs_quiet_environment).toBe(false)
            expect(res.body.prefers_small_group).toBe(false)
        })


        it('should return 400 when preferences already exist for the user', async () => {
            await request(app)
                .post('/users/1/preferences')
                .send({ needs_quiet_environment: true })

            const res = await request(app)
                .post('/users/1/preferences')
                .send({ needs_quiet_environment: false })

            expect(res.statusCode).toBe(400)
            expect(res.body).toHaveProperty('error') // primary key violation
        })

        it('should return 400 when the user does not exist', async () => {
            const res = await request(app)
                .post('/users/9999/preferences')
                .send({ needs_quiet_environment: true })

            expect(res.statusCode).toBe(400)
            expect(res.body).toHaveProperty('error') // foreign key violation
        })
    })   

    describe('PATCH /:userId/preferences', () => {
        beforeEach(async () => {
            await request(app)
                .post('/users/1/preferences')
                .send({
                    needs_quiet_environment: true,
                    needs_low_sensory_environment: true,
                    needs_step_free_access: false,
                    needs_trained_staff: false,
                    needs_communication_support: false,
                    prefers_small_group: false
                })
        })

        it('should update the preferences for a user', async () => {
            const updated = {
                needs_quiet_environment: false,
                needs_low_sensory_environment: false,
                needs_step_free_access: true,
                needs_trained_staff: true,
                needs_communication_support: true,
                prefers_small_group: true
            }

            const res = await request(app)
                .patch('/users/1/preferences')
                .send(updated)

            expect(res.statusCode).toBe(200)
            expect(res.body).toMatchObject({
                user_id: '1',
                ...updated
            })
        })

        it('should reset any preferences left out of the body to false', async () => {
            const res = await request(app)
                .patch('/users/1/preferences')
                .send({ needs_step_free_access: true })

            expect(res.statusCode).toBe(200)
            expect(res.body).toMatchObject({
                needs_step_free_access: true,
                needs_quiet_environment: false,       // was true before the patch
                needs_low_sensory_environment: false  // was true before the patch
            })
        })


        it('should return 400 when the user has no preferences yet', async () => {
            const res = await request(app)
                .patch('/users/2/preferences')
                .send({ needs_quiet_environment: true })

            expect(res.statusCode).toBe(400)
            expect(res.body).toEqual({ error: 'Unable to locate user preferences.' })
        })

        it('should return 400 when the user does not exist', async () => {
            const res = await request(app)
                .patch('/users/9999/preferences')
                .send({ needs_quiet_environment: true })

            expect(res.statusCode).toBe(400)
            expect(res.body).toEqual({ error: 'Unable to locate user preferences.' })
        })
    })




})