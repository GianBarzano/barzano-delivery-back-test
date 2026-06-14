import "dotenv/config";
import Fastify from "fastify";
import { makeLoginController } from "./presentation/factory/controller/makeLoginController";
import { makeRegisterStoreController } from "./presentation/factory/controller/makeRegisterStoreController";
import { makeCreateProductGroupController } from "./presentation/factory/controller/makeCreateProductGroupController";
import { makeUpdateProductGroupController } from "./presentation/factory/controller/makeUpdateProductGroupController";
import { makeDeleteProductGroupController } from "./presentation/factory/controller/makeDeleteProductGroupController";
import { makeCreateProductController } from "./presentation/factory/controller/makeCreateProductController";
import { makeUpdateProductController } from "./presentation/factory/controller/makeUpdateProductController";
import { makeDeleteProductController } from "./presentation/factory/controller/makeDeleteProductController";
import { makeFindProductController } from "./presentation/factory/controller/makeFindProductController";
import { makeUpdateStorePhotoController } from "./presentation/factory/controller/makeUpdateStorePhotoController";
import { makeUpdateProductPhotoController } from "./presentation/factory/controller/makeUpdateProductPhotoController";
import { makeFindCatalogController } from "./presentation/factory/controller/makeFindCatalogController";
import { makeFindStoreController } from "./presentation/factory/controller/makeFindStoreController";
import { makeUpdateStoreController } from "./presentation/factory/controller/makeUpdateStoreController";
import { makeCreateStorePhotoUploadSignatureController } from "./presentation/factory/controller/makeCreateStorePhotoUploadSignatureController";
import { makeCreateProductPhotoUploadSignatureController } from "./presentation/factory/controller/makeCreateProductPhotoUploadSignatureController";

const app = Fastify();

app.addHook("onRequest", (request, reply, done) => {
  reply.header("Access-Control-Allow-Origin", "*");
  reply.header("Access-Control-Allow-Methods", "GET, POST, PATCH, DELETE, OPTIONS");
  reply.header("Access-Control-Allow-Headers", "Content-Type, Authorization");

  if (request.method === "OPTIONS") {
    reply.code(204).send();
    return;
  }

  done();
});

const handleController = async (controller: any, req: any, res: any) => {
  const response = await controller.handle({
    body: req.body,
    params: req.params,
    query: req.query,
    headers: req.headers,
  });

  return res.status(response.statusCode).send(response.body);
};

app.post("/login", async (req, res) => {
  const controller = makeLoginController();
  return handleController(controller, req, res);
});

app.post("/register", async (req, res) => {
  const controller = makeRegisterStoreController();
  return handleController(controller, req, res);
});

app.get("/catalog", async (req, res) => {
  const controller = makeFindCatalogController();
  return handleController(controller, req, res);
});

app.get("/findStore", async (req, res) => {
  const controller = makeFindStoreController();
  return handleController(controller, req, res);
});

app.post("/createProductGroup", async (req, res) => {
  const controller = makeCreateProductGroupController();
  return handleController(controller, req, res);
});

app.patch("/updateProductGroup", async (req, res) => {
  const controller = makeUpdateProductGroupController();
  return handleController(controller, req, res);
});

app.delete("/deleteProductGroup", async (req, res) => {
  const controller = makeDeleteProductGroupController();
  return handleController(controller, req, res);
});

app.post("/createProduct", async (req, res) => {
  const controller = makeCreateProductController();
  return handleController(controller, req, res);
});

app.patch("/updateProduct", async (req, res) => {
  const controller = makeUpdateProductController();
  return handleController(controller, req, res);
});

app.patch("/updateProductPhoto", async (req, res) => {
  const controller = makeUpdateProductPhotoController();
  return handleController(controller, req, res);
});

app.delete("/deleteProduct", async (req, res) => {
  const controller = makeDeleteProductController();
  return handleController(controller, req, res);
});

app.get("/findProduct", async (req, res) => {
  const controller = makeFindProductController();
  return handleController(controller, req, res);
});

app.patch("/updateStorePhoto", async (req, res) => {
  const controller = makeUpdateStorePhotoController();
  return handleController(controller, req, res);
});

app.patch("/updateStore", async (req, res) => {
  const controller = makeUpdateStoreController();
  return handleController(controller, req, res);
});

app.get("/storePhotoUploadSignature", async (req, res) => {
  const controller = makeCreateStorePhotoUploadSignatureController();
  return handleController(controller, req, res);
});

app.get("/productPhotoUploadSignature", async (req, res) => {
  const controller = makeCreateProductPhotoUploadSignatureController();
  return handleController(controller, req, res);
});

app.listen({
  port: 3000,
});
