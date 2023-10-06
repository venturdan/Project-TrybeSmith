import { expect } from 'chai';
import sinon from 'sinon';
import { getAllOrders } from '../../../src/services/order.service';
import OrderModel from '../../../src/database/models/order.model';

describe('getAllOrders', function () {
  beforeEach(function () { sinon.restore(); });
  it('createOrders', async function () {
    const buildModel = OrderModel.build([] as any);
    sinon.stub(OrderModel, 'findAll').resolves(buildModel as any);
    const { data, status } = await getAllOrders();

    expect(status).to.be.equal(200);
    expect(data).to.be.deep.equal([])
  })

});