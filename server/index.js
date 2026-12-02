import express from 'express'

const app = express()
const port = Number(process.env.PORT) || 3000;

async function main() {

	app.use(express.json())

	app.get('/transactions', (req, res) => { 

		res.status(200).json({
			message: 'success'
		})
	})

	app.listen(port, () => { 
		console.log(`Server is running on port ${port}`)
	})
}

main()