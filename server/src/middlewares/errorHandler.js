const errorHandler = (err, req, res, next) => {
	console.error(err.stack);
	
	const statusCode = err.statusCode || 500;
	const mensaje = err.message || "Error interno del servidor";
	
	res.status(statusCode).json({
		success: false,
		message: message,
	});
}

export default errorHandler