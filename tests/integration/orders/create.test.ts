import sinon from 'sinon';
import chai, { expect } from 'chai';
import chaiHttp from 'chai-http';
import OrderModel from '../../../src/database/models/order.model';
import ProductModel from '../../../src/database/models/product.model';
import app from '../../../src/app';
import UserModel from '../../../src/database/models/user.model';

chai.use(chaiHttp);

describe('POST /orders', function () {
  beforeEach(function () { sinon.restore(); });
  it('Verifica se é possível adicionar uma nova venda', async function () {
    
    const buildModel = OrderModel.build({ id: 4, userId: 1 });
    sinon.stub(OrderModel, 'create').resolves(buildModel);

    const buildProduct = ProductModel.build([1] as any);
    sinon.stub(ProductModel, 'update').resolves(buildProduct as any);

    sinon.stub(UserModel, 'findByPk').resolves(true as any);

    
    const responseHTTP = await chai.request(app)
      .post('/orders')
      .set("authorization", 'Beare eyJhbGciOiJIUzI1NiJ9.SGFnYXI.OmFW8zjW1LV_In9plTSRfRNx4hiItt09MtSNVabuXZ8')
      .send({
        "productIds": [1],
        "userId": 1
      });

    
    expect(responseHTTP.status).to.be.equal(201);
    expect(responseHTTP.body).to.be.deep.equal({
      "userId": 1,
      "productIds": [
        1
      ]
    })
  })

  it('Analisa se cadastrar um novo pedido sem o token válido', async function () {
    
    const responseHTTP = await chai.request(app)
      .post('/orders')
      .set("authorization", 'Beare invalid-token')
      .send({
        "productIds": [1],
        "userId": 1
      });

    
    expect(responseHTTP.status).to.be.equal(401);
    expect(responseHTTP.body).to.be.deep.equal({ message: 'Invalid token' })
  })

  it('Analisa se cadastrar um novo pedido sem o token', async function () {
    
    const responseHTTP = await chai.request(app)
      .post('/orders')
      .send({
        "productIds": [1],
        "userId": 1
      });

    
    expect(responseHTTP.status).to.be.equal(401);
    expect(responseHTTP.body).to.be.deep.equal({ message: 'Token not found' })
  })

  it('Analisa se cadastrar um novo pedido sem o id do usuário', async function () {
    
    const responseHTTP = await chai.request(app)
      .post('/orders')
      .set("authorization", 'Beare eyJhbGciOiJIUzI1NiJ9.SGFnYXI.OmFW8zjW1LV_In9plTSRfRNx4hiItt09MtSNVabuXZ8')
      .send({
        "productIds": [1],
      });

    
    expect(responseHTTP.status).to.be.equal(400);
    expect(responseHTTP.body).to.be.deep.equal({ message: '"userId" is required' })
  })

  it('Analisa se cadastrar um novo pedido com o userId inválido', async function () {
    
    const responseHTTP = await chai.request(app)
      .post('/orders')
      .set("authorization", 'Beare eyJhbGciOiJIUzI1NiJ9.SGFnYXI.OmFW8zjW1LV_In9plTSRfRNx4hiItt09MtSNVabuXZ8')
      .send({
        "productIds": [1],
        "userId": 'string',
      });

    
    expect(responseHTTP.status).to.be.equal(422);
    expect(responseHTTP.body).to.be.deep.equal({ message: '"userId" must be a number' })
  })

  it('Analisa se cadastrar um novo pedido com o userId desconhecido', async function () {
    
    const buildModel = UserModel.build({
      id: 1,
      username: 'Balote',
      vocation: 'LAdino',
      level: 10,
      password: '$2a$10$5kOHhx8Y70T9adYR59QGWeK/DoL3AXljUaxb3fsQPbsX1WN/a9I4e'
    })

    sinon.stub(UserModel, 'findByPk').resolves(null);

    
    const responseHTTP = await chai.request(app)
      .post('/orders')
      .set("authorization", 'Beare eyJhbGciOiJIUzI1NiJ9.SGFnYXI.OmFW8zjW1LV_In9plTSRfRNx4hiItt09MtSNVabuXZ8')
      .send({
        "productIds": [1],
        "userId": 200,
      });

    
    expect(responseHTTP.status).to.be.equal(404);
    expect(responseHTTP.body).to.be.deep.equal({ message: '"userId" not found' })
  })

  it('Analisa se cadastrar um novo pedido sem o producIds', async function () {
    
    sinon.stub(UserModel, 'findByPk').resolves(true as any);
    const responseHTTP = await chai.request(app)
      .post('/orders')
      .set("authorization", 'Beare eyJhbGciOiJIUzI1NiJ9.SGFnYXI.OmFW8zjW1LV_In9plTSRfRNx4hiItt09MtSNVabuXZ8')
      .send({
        "userId": 1
      });


    
    expect(responseHTTP.status).to.be.equal(400);
    expect(responseHTTP.body).to.be.deep.equal({ message: '"productIds" is required' })
  })

  it('Analisa se cadastrar um novo pedido sem o producIds ser do tipo array', async function () {
    
    sinon.stub(UserModel, 'findByPk').resolves(true as any);
    const responseHTTP = await chai.request(app)
      .post('/orders')
      .set("authorization", 'Beare eyJhbGciOiJIUzI1NiJ9.SGFnYXI.OmFW8zjW1LV_In9plTSRfRNx4hiItt09MtSNVabuXZ8')
      .send({
        "productIds": "solar",
        "userId": 1
      });

    
    expect(responseHTTP.status).to.be.equal(422);
    expect(responseHTTP.body).to.be.deep.equal({ message: '"productIds" must be an array' })
  })

  it('Analisa se cadastrar um novo pedido com um array vazio', async function () {
    
    sinon.stub(UserModel, 'findByPk').resolves(true as any);
    const responseHTTP = await chai.request(app)
      .post('/orders')
      .set("authorization", 'Beare eyJhbGciOiJIUzI1NiJ9.SGFnYXI.OmFW8zjW1LV_In9plTSRfRNx4hiItt09MtSNVabuXZ8')
      .send({
        "productIds": [],
        "userId": 1
      });

    
    expect(responseHTTP.status).to.be.equal(422);
    expect(responseHTTP.body).to.be.deep.equal({ message: '"productIds" must include only numbers' })
  })

});