import express from "express";

export const helloWorld = (req, res, next) => {
	try {
		res.send("Hola mundo! :D");
	} catch(err) {
		next(err); // Lo captura errorHandler
	}
}