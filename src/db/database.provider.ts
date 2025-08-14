import { ConfigService } from '@nestjs/config';
import { DataSource } from 'typeorm';

export const databaseProviders = [
  {
    provide: 'DATA_SOURCE',
    // Inject ConfigService vào factory
    inject: [ConfigService],
    useFactory: async (configService: ConfigService) => {
      // Lấy nguyên object database trong file configuration.ts
      const db = configService.get<{
        host: string;
        port: number;
        user: string;
        password: string;
        name: string;
      }>('config.database');

      if(!db) {
        throw new Error('Database configuration is not defined');
      }
     

      const dataSource = new DataSource({
        type: 'postgres',
        host: db.host,
        port: db.port,
        username: db.user,
        password: db.password,
        database: db.name,
        entities: [__dirname + '/../**/*.entity{.ts,.js}'],
        synchronize: true,          // nhớ tắt khi prod
      });

      return dataSource.initialize();
    },
  },
];
