import morgan from 'morgan';

morgan.token('id', (req) => req.id);

export const requestLogger = morgan('[:id] :method :url :status :response-time ms');
