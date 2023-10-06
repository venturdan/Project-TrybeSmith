import sinon from 'sinon';
import chai, { expect } from 'chai';
import chaiHttp from 'chai-http';
import ProductModel from '../../../src/database/models/product.model';
import { returnModelList } from '../../mocks/product.mock';
import app from '../../../src/app';

chai.use(chaiHttp);

describe('GET /products', function () {
  beforeEach(function () { sinon.restore(); });
  it('Retornar a lista de produtos', async function () {
    
    const modelBuild = ProductModel.build(returnModelList as any);
    sinon.stub(ProductModel, 'findAll').resolves(modelBuild as any);

    
    const responseHTTP = await chai.request(app).get('/products');

    
    expect(responseHTTP.status).to.equal(200);
    expect(responseHTTP.body).to.be.deep.equal(returnModelList);
  })

});