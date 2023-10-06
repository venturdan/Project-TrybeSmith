import sinon from 'sinon';
import chai, { expect } from 'chai';
import chaiHttp from 'chai-http';
import UserModel from '../../../src/database/models/user.model';
import app from '../../../src/app';


chai.use(chaiHttp);

describe('POST /login', function () {
  beforeEach(function () { sinon.restore(); });
  it('Verifica se é possível fazer login', async function () {

    const buildModel = UserModel.build({
      id: 1,
      username: 'Balote',
      vocation: 'LAdino',
      level: 10,
      password: '$2a$10$/vHGzxYc1XVx/yzdbpLCIOtVDOIYgTyecuXri30NXSrImSAg1bDE2'
    })
    sinon.stub(UserModel, 'findOne').resolves(buildModel);

    const responseHTTP = await chai.request(app).post('/login').send({
      "username": "Balote",
      "password": "terrível"
    });

    expect(responseHTTP.status).to.be.equal(200);
    expect(responseHTTP.body).to.haveOwnProperty('token');
  })

  it('Analise se login sem username', async function () {
    const responseHTTP = await chai.request(app).post('/login').send({
      "password": "terrível"
    });

    expect(responseHTTP.status).to.be.equal(400);
    expect(responseHTTP.body).to.be.deep.equal({ message: '"username" and "password" are required' });
  })

  it('Analise se login sem password', async function () {
    const responseHTTP = await chai.request(app).post('/login').send({
      "username": "Balote"
    });

    expect(responseHTTP.status).to.be.equal(400);
    expect(responseHTTP.body).to.be.deep.equal({ message: '"username" and "password" are required' });
  })

  it('Verifica usuário não encontrado', async function () {
    const buildModel = UserModel.build({
      id: 1,
      username: 'Balote',
      vocation: 'LAdino',
      level: 10,
      password: '$2a$10$/vHGzxYc1XVx/yzdbpLCIOtVDOIYgTyecuXri30NXSrImSAg1bDE2'
    })
    sinon.stub(UserModel, 'findOne').resolves(null);

    const responseHTTP = await chai.request(app).post('/login').send({
      "username": "Lothbrok",
      "password": "terrível"
    });


    expect(responseHTTP.status).to.be.equal(401);
    expect(responseHTTP.body).to.be.deep.equal({ message: 'Username or password invalid' });
  })

  it('Verifica password não encontrado', async function () {
    
    const buildModel = UserModel.build({
      id: 1,
      username: 'Balote',
      vocation: 'LAdino',
      level: 10,
      password: '$2a$10$/vHGzxYc1XVx/yzdbpLCIOtVDOIYgTyecuXri30NXSrImSAg1bDE2'
    })
    sinon.stub(UserModel, 'findOne').resolves(buildModel);

    
    const responseHTTP = await chai.request(app).post('/login').send({
      "username": "Balote",
      "password": "errado"
    });


    expect(responseHTTP.status).to.be.equal(401);
    expect(responseHTTP.body).to.be.deep.equal({ message: 'Username or password invalid' });
  })


});