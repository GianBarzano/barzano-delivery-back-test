import Fastify from 'fastify';
import { makeHelloController } from './presentation/factory/makeHelloController';
import { makeGreetController } from './presentation/factory/makeGreetController';

const app = Fastify();

app.get('/hello', async (req, res) => {
	const controller = makeHelloController();
  
	const response = await controller.handle({
		body: req.body,
		query: req.query,
		headers: req.headers,
	});

	return res.status(response.statusCode).send(response.body);
});

app.post('/greet', async (req, res) => {
	const controller = makeGreetController();
  
	const response = await controller.handle({
		body: req.body as any,
		query: req.query,
		headers: req.headers,
	});

	return res.status(response.statusCode).send(response.body);
});

app.listen({
  port: 3000,
});