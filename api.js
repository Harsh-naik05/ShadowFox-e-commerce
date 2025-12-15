/* api.js - backend-ready client wrapper (demo) */
const API = {
  async getProducts(){
    // In a real app, change to: return fetch('/api/products').then(r=>r.json());
    // demo static dataset:
    return [
      {id:1,name:'Classic T-Shirt',price:499,pop:5,image:'assets/Classic T-Shirt.jpg',small:'Comfort cotton tee',desc:'Classic cotton T-shirt. Comfortable and breathable.'},
      {id:2,name:'Wireless Earbuds',price:2299,pop:9,image:'assets/Wireless Earbuds.jpg',small:'Bluetooth 5.3 earbuds',desc:'Long battery life, great sound.'},
      {id:3,name:'Ceramic Mug',price:249,pop:4,image:'assets/Ceramic Mug.jpg',small:'350ml mug',desc:'Microwave & dishwasher safe.'},
      {id:4,name:'Desk Lamp',price:1499,pop:6,image:'assets/Desk Lamp.jpg',small:'Adjustable lamp',desc:'Dimmable LED lamp with adjustable neck.'},
      {id:5,name:'Running Shoes',price:3299,pop:8,image:'assets/Running Shoes.jpg',small:'Lightweight shoes',desc:'Breathable upper and responsive sole.'},
      {id:6,name:'Water Bottle',price:699,pop:3,image:'assets/Water Bottle.jpg',small:'1L stainless',desc:'Keeps drinks cold for hours.'},
      {id:7,name:'Backpack',price:1999,pop:7,image:'assets/Backpack.jpg',small:'Everyday backpack',desc:'Padded laptop sleeve and multiple pockets.'},
      {id:8,name:'Scented Candle',price:399,pop:2,image:'assets/Scented Candle.jpg',small:'Soy wax candle',desc:'Long burning and natural fragrance.'}
    ];
  },
  async checkout(payload){
    // In a real app: return fetch('/api/checkout', {method:'POST',body:JSON.stringify(payload)}).then(r=>r.json());
    console.log('Checkout payload (demo):', payload);
    // Simple validation
    if(!payload.cart || payload.cart.length===0) return {status:'error',message:'Cart is empty'};
    return {status:'success',message:'Order received (demo).'};
  }
};

