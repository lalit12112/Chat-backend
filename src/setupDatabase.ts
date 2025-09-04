import mongoose from 'mongoose';
import { config } from './config';
import logger from 'bunyan';

const log: logger = config.createLogger('setupdatabase');

export default () => {
  const connect = () => {
    mongoose
      .connect(`${config.DATABASE_URL}`)
      .then(() => {
        log.info('Sucess connet to db');
      })
      .catch((error) => {
        log.error('Error connecting to database', error);
        return process.exit(1);
      });
  };
  connect();

  mongoose.connection.on('disconnected', connect);
};
