import {next} from '@vercel/functions';
import key from './deployment-key.js';
import {authorize} from './auth.js';

export const config={runtime:'nodejs',matcher:['/(.*)']};
export default async function middleware(request){
 const response=await authorize(request,process.env.ATLAS_LOGIN,key);
 return response||next();
}
