import dotenv from "dotenv";
dotenv.config();

export const config = {
	port: process.env.PORT || 3000,
	cors: {
		allowedOrigins: process.env.ALLOWED_ORIGINS,
	},
	db: {
		host: process.env.DB_HOST,
		port: process.env.DB_PORT,
		user: process.env.DB_USER,
		pass: process.env.DB_PASS,
		name: process.env.DB_NAME,
	}
}

export default config;