const client = require('./client');

async function init(){
    const result  = await client.get('user:3');
    await client.expire('user:3', 6);
        console.log(result);
}

init();