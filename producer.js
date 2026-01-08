const kafka = require('./kafka')
const producer = kafka.producer()

const run  = async () =>{
    await producer.connect()

    await producer.send({
        topic:'order-created',
        messages:[
            {
                key:'order1',
                value: JSON.stringify({
                    orderId:101,
                    user:'tanishq',
                    item:'pizza'
                })
            }
        ]
    })

    console.log('message sent to kafka')
    await producer.disconnect()
}

run()