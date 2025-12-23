import { CustomerRepository } from '~/repository/customer';

export default defineEventHandler(async (event) => {
  var id = getIdParam(event);

  const customerRepo = new CustomerRepository(event.context.db);

  return customerRepo.searchId(id);
});
