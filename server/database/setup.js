require('dotenv').config()
const fs = require('fs')
const path = require('path')

const db = require('./connect')

const sqlFiles = process.env.NODE_ENV === 'test'
    ? ['../__tests__/integration/reset.sql']
    : ['send.sql', 'seed.sql']

async function setup() {
    try {
        console.log('NODE_ENV:', process.env.NODE_ENV)

        const result = await db.query(`
            SELECT current_database(), current_user
        `)

        console.log('Connected to:', result.rows[0])

        for (const file of sqlFiles) {
            console.log('Executing:', file)
            const sql = fs.readFileSync(path.join(__dirname, file), 'utf8')
            await db.query(sql)
        }

        console.log('Setup complete')
    } catch (error) {
        console.error('Setup failed:', error)
        process.exitCode = 1
    } finally {
        await db.end()
    }
}

setup()