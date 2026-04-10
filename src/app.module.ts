import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from './database/database.module';
import { AdminResolver } from './admin/admin.resolver';
import { AdminService } from './admin/admin.service';
import { WorkspaceService } from './workspace/workspace.service';
import { WorkspaceResolver } from './workspace/workspace.resolver';
import { WorkspaceModule } from './workspace/workspace.module';
import { config } from 'dotenv';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
config();
@Module({
  imports: [DatabaseModule, WorkspaceModule,
    ConfigModule.forRoot({ isGlobal: true }),
   MongooseModule.forRoot(
      process.env.DB!,
      //    {
      //  maxPoolSize: 50, // ⬅ controls DB load
      // minPoolSize: 5,
      // socketTimeoutMS: 45000,
      // serverSelectionTimeoutMS: 5000,
      // retryWrites: true,
      // readPreference: 'primaryPreferred',            // Force IPv4
      // }
    ),
  ],
  controllers: [AppController],
  providers: [AppService, AdminResolver, AdminService, WorkspaceService, WorkspaceResolver],
})
export class AppModule {}
