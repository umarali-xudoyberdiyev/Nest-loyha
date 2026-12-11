import { INestApplication } from "@nestjs/common";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";

export function SwaggerSetup(app: INestApplication) {
  const config = new DocumentBuilder()
    .setTitle("FN2 GAME")
    .setDescription("Bu FN2 tomonidan qilingan")
    .setVersion("7.7.7")
    .addBearerAuth()
    .build()

  const document = () => SwaggerModule.createDocument(app, config)
  SwaggerModule.setup("api/swagger", app, document)
}
