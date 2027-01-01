
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.js';

describe('KaziConnect Main Workflow (e2e)', () => {
  let app: INestApplication<App>;
  let providerToken: string;
  let seekerToken: string;
  let opportunityId: string;

  const uniqueId = `${Date.now()}`;

  beforeAll(async () => {
    const moduleFixture: TestingModule =
      await Test.createTestingModule({
        imports: [AppModule],
      }).compile();

    app = moduleFixture.createNestApplication();

    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );

    await app.init();
  });

  it('should register an opportunity provider', async () => {
    await request(app.getHttpServer())
      .post('/users/register')
      .send({
        name: 'Test Provider',
        email: `provider${uniqueId}@example.com`,
        password: 'Password123!',
        role: 'opportunity_provider',
      })
      .expect(201);
  });

  it('should login the opportunity provider', async () => {
    const response = await request(app.getHttpServer())
      .post('/users/login')
      .send({
        email: `provider${uniqueId}@example.com`,
        password: 'Password123!',
      })
      .expect(201);

    providerToken = response.body.access_token;
    expect(providerToken).toBeDefined();
  });

  it('should create an opportunity', async () => {
    const response = await request(app.getHttpServer())
      .post('/opportunities')
      .set('Authorization', `Bearer ${providerToken}`)
      .send({
        title: 'Biology Teaching Internship',
        description:
          'Assist teachers in preparing and delivering Biology lessons.',
        organization: 'Garissa Learning Centre',
        location: 'Garissa',
        type: 'internship',
        requirements: ['Biology knowledge', 'Communication skills'],
        deadline: '2027-12-31',
      })
      .expect(201);

    opportunityId = response.body._id;
    expect(opportunityId).toBeDefined();
  });

  it('should register a job seeker', async () => {
    await request(app.getHttpServer())
      .post('/users/register')
      .send({
        name: 'Test Job Seeker',
        email: `seeker${uniqueId}@example.com`,
        password: 'Password123!',
        role: 'job_seeker',
      })
      .expect(201);
  });

  it('should login the job seeker', async () => {
    const response = await request(app.getHttpServer())
      .post('/users/login')
      .send({
        email: `seeker${uniqueId}@example.com`,
        password: 'Password123!',
      })
      .expect(201);

    seekerToken = response.body.access_token;
    expect(seekerToken).toBeDefined();
  });

  it('should browse available opportunities', async () => {
    const response = await request(app.getHttpServer())
      .get('/opportunities')
      .expect(200);

    expect(response.body.data).toBeInstanceOf(Array);
    expect(response.body.data.length).toBeGreaterThan(0);
  });

  it('should submit an application', async () => {
    await request(app.getHttpServer())
      .post('/applications')
      .set('Authorization', `Bearer ${seekerToken}`)
      .send({
        opportunityId,
        coverLetter: 'I am interested in this Biology internship.',
      })
      .expect(201);
  });

  it('should retrieve the job seeker applications', async () => {
    const response = await request(app.getHttpServer())
      .get('/applications/my')
      .set('Authorization', `Bearer ${seekerToken}`)
      .expect(200);

    expect(response.body).toBeInstanceOf(Array);
    expect(response.body.length).toBe(1);
    expect(response.body[0].opportunity._id).toBe(opportunityId);
  });

  afterAll(async () => {
    await app.close();
  });
});
