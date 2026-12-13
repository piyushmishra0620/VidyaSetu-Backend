"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const testing_1 = require("@nestjs/testing");
const supertest_1 = __importDefault(require("supertest"));
const app_module_1 = require("../src/app.module");
describe('Application foundation (e2e)', () => {
    let app;
    beforeAll(async () => {
        process.env.NODE_ENV = 'test';
        process.env.PORT = '3000';
        const moduleFixture = await testing_1.Test.createTestingModule({
            imports: [app_module_1.AppModule],
        }).compile();
        app = moduleFixture.createNestApplication();
        app.enableVersioning({
            type: common_1.VersioningType.URI,
            defaultVersion: '1',
        });
        app.useGlobalPipes(new common_1.ValidationPipe({
            whitelist: true,
            forbidNonWhitelisted: true,
            transform: true,
        }));
        await app.init();
    });
    afterAll(async () => {
        await app.close();
    });
    it('/v1/status returns application status', async () => {
        await (0, supertest_1.default)(app.getHttpServer())
            .get('/v1/status')
            .expect(200)
            .expect(({ body }) => {
            expect(body.status).toBe('ok');
        });
    });
    it('/v1/health returns liveness status', async () => {
        await (0, supertest_1.default)(app.getHttpServer())
            .get('/v1/health')
            .expect(200)
            .expect(({ body }) => {
            expect(body.status).toBe('ok');
            expect(body.details.app.status).toBe('up');
        });
    });
});
//# sourceMappingURL=app.e2e-spec.js.map