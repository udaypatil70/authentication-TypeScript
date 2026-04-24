import express from 'express';
import type {Router} from 'express'
import AuthenticationController from './contoller';
import  { restrictToAuthenticatedUser } from '../middleware/auth-middleware'

export const authRouter = express.Router()

const authenticationController = new AuthenticationController()

authRouter.post('/sing-up', authenticationController.handleSignup.bind(authenticationController))
authRouter.post('/sign-in', authenticationController.handleSignin.bind(authenticationController))

authRouter.get('/me',  restrictToAuthenticatedUser(), authenticationController.handleMe.bind(authenticationController))