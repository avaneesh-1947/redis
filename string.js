const client = require('./client');

async function init(){
    await client.set('user:6','hey how are you')
    const result = await client.get('user:6'); // we can use get funtion to get some value
    await client.expire('user:4',10); // user:4 key will be expire after 10 sec
    console.log('result->', result);
}
init();