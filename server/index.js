import express from 'express'

const app = express()
const port = 5173;

async function main() {

	app.use(express.json())

	app.get('/transactions', (req, res) => { 

		console.log(req)
		res.status(200).json({
			message: 'success'
		})
	})

	app.listen(port, () => { 
		console.log(`Server is running on port ${port}`)
	})
}

main()