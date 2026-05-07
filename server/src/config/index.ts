import prodConfig from './prod.json' assert { type: 'json' };

export const config = {
  port: prodConfig.App.PORT || 4000,
  mongodbUri: prodConfig.Database.URL || 'mongodb://localhost:27017/customer-segmentation',
};