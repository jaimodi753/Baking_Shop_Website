class OrderRepository {
  constructor(storage = null) {
    this.storage = storage;
  }

  getStorage() {
    return this.storage || window.localStorage;
  }

  load() {
    try {
      const storage = this.getStorage();
      const orders = JSON.parse(storage.getItem('bings-weblab-orders') || '[]');
      const draft = JSON.parse(storage.getItem('bings-weblab-draft') || '{}');
      return {
        orders: Array.isArray(orders) ? orders : [],
        draft: Object.assign(CakeDraft.create(), draft),
      };
    } catch {
      return { orders: [], draft: CakeDraft.create() };
    }
  }

  save(orders, draft) {
    const storage = this.getStorage();
    storage.setItem('bings-weblab-orders', JSON.stringify(orders));
    storage.setItem('bings-weblab-draft', JSON.stringify(draft));
  }
}
