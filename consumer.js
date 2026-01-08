const { PartitionAssigners } = require('kafkajs');
const kafka = require('./kafka')
const consumer = kafka.consumer({
    groupId:'delivery-group'
})

const run = async ()=>{
    await  consumer.connect();
    await consumer.subscribe({
        topic:'order-created',
        fromBeginning:true,
    })

    await consumer.run({
         eachMessage: async({ topic, Partition, message}) =>{
            console.log('new order received')
            console.log(message.value.toString())
         }
    })
}

run()