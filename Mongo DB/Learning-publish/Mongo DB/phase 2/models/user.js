import mongoose from 'mongoose';

const user_schema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        validate:{
            validator:function (value){
                return value.includes('@');
            },
            message:'Email must include @'
        }
    },
    role: {
        type: String,
        required: true
    }
});

const User = mongoose.model('User', user_schema);
export default User;
