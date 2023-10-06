import sinon from 'sinon';
import chai, { expect } from 'chai';
import chaiHttp from 'chai-http';
import ProductModel from '../../../src/database/models/product.model';
import { returnModel, returnResponse } from '../../mocks/product.mock';
import app from '../../../src/app'


chai.use(chaiHttp);

describe('POST /products', function () {
  beforeEach(function () { sinon.restore(); });
  it('Retorno de Dados', async function () {
    
    const modelBuild = ProductModel.build(returnModel);
    sinon.stub(ProductModel, 'create').resolves(modelBuild as any);

    
    const responseHTTP = await chai.request(app).post('/products').send({
      "name": "Martelo de Thor",
      "price": "30 peças de ouro",
      "orderId": 4
    });

    
    expect(responseHTTP.status).to.equal(201);
    expect(responseHTTP.body).to.be.deep.equal(returnResponse);
  })

  it('Analisa se cadastra um produto na ausência do nome', async function () {
    
    const responseHTTP = await chai.request(app).post('/products').send({
      "price": "30 peças de ouro",
      "orderId": 4
    });

    
    expect(responseHTTP.status).to.equal(400);
    expect(responseHTTP.body).to.be.deep.equal({ message: '"name" is required' });
  })

  it('Analisa se cadastra um produto com o nome inválido', async function () {
    
    const responseHTTP = await chai.request(app).post('/products').send({
      "name": 55,
      "price": "30 peças de ouro",
      "orderId": 4
    });

    
    expect(responseHTTP.status).to.equal(422);
    expect(responseHTTP.body).to.be.deep.equal({ message: '"name" must be a string' });
  })

  it('Analisa se cadastra um produto com o nome inválido', async function () {
    
    const responseHTTP = await chai.request(app).post('/products').send({
      "name": "55",
      "price": "30 peças de ouro",
      "orderId": 4
    });

    
    expect(responseHTTP.status).to.equal(422);
    expect(responseHTTP.body).to.be.deep.equal({ message: '"name" length must be at least 3 characters long' });
  })

  it('Analisa se cadastra um produto na ausência do price', async function () {
    
    const responseHTTP = await chai.request(app).post('/products').send({
      "name": "Martelo de Thor",
      "orderId": 4
    });

    
    expect(responseHTTP.status).to.equal(400);
    expect(responseHTTP.body).to.be.deep.equal({ message: '"price" is required' });
  })

  it('Analisa se cadastra um produto com o price inválido', async function () {
    
    const responseHTTP = await chai.request(app).post('/products').send({
      "name": "Martelo de Thor",
      "price": 30,
      "orderId": 4
    });

    
    expect(responseHTTP.status).to.equal(422);
    expect(responseHTTP.body).to.be.deep.equal({ message: '"price" must be a string' });
  })

  it('Analisa se cadastra um produto com o price inválido', async function () {
    
    const responseHTTP = await chai.request(app).post('/products').send({
      "name": "Martelo de Thor",
      "price": "3",
      "orderId": 4
    });

    
    expect(responseHTTP.status).to.equal(422);
    expect(responseHTTP.body).to.be.deep.equal({ message: '"price" length must be at least 3 characters long' });
  })

});