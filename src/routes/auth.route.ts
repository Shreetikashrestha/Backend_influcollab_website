import {Router} from 'express';
import { register, login } from '../controllers/auth.controller';
import { authorizedMiddleware } from '../middlewares/authorization.middleware';


const router= Router();



router.post('/register', register);
router.post('/login', login);

// Dashboard route, only accessible if logged in
router.get('/dashboard', authorizedMiddleware, (req, res) => {
	// You can customize the dashboard response as needed
	res.json({
		message: 'Welcome to your dashboard!',
		user: req.user
	});
});


// router.get("/whoami", authorizedMiddleware, getProfile); // Uncomment and implement getProfile if needed

export default router;
