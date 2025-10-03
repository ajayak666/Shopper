const mongoose = require('mongoose');

mongoose.connect('mongodb+srv://fathimasasna917:fthma.sasna@cluster0.lixrdgk.mongodb.net/backend?retryWrites=true&w=majority&appName=Cluster0')
.then(()=> console.log('connected'))
.catch((err) =>console.log(err))
