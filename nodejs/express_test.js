import express from 'express';

const app = express();
const port = 3000;

// 日志记录中间件
const logger = (req, res, next) => {
    console.log(`Request Type: ${req.method} ${req.url}`);
    next();
}

app.use(logger);

// 身份认证中间件
const authMiddleware = (req, res, next) => {
    if (req.headers.authorization && req.headers.authorization === 'zjr123456') {
        next();
    } else {
        res.status(401).send('Unauthorized');
    }
};

app.get('/', (req, res) => {
    res.send('Hello, world!')
});

const userRouter = express.Router();

// 定义用户相关的路由
userRouter.get('/', (req, res) => {
    res.send('List of users')
});

userRouter.post('/submit', authMiddleware, (req, res) => {
    res.send('From submitted!');
});

userRouter.get('/:id', authMiddleware, (req, res) => {
    const userId = req.params.id;
    res.send(`User ID: ${userId}`);
});

userRouter.get('/search/:query', authMiddleware, (req, res) => {
    const query = req.params.query;
    res.send(`Search query: ${query}`);
});

userRouter.get('/search', authMiddleware, (req, res) => {
    const query = req.query.name
    res.send(`Search query: ${query}`);
});

app.use('/users', authMiddleware, userRouter);

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`)
});
