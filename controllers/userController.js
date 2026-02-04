import bcrypt from "bcrypt";
import User from "../models/userModel.js";

const register = async (request, response) => {
  try {
    const { name, username, password } = request.body;

    if (!name || !username || !password) {
      return response.status(400).json({
        error: "All fields are required"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      name,
      username,
      password: hashedPassword
    });

    response.json({
      message: "Successfully registered"
    });

  } catch (error) {
    response.status(500).json({ error: error.message });
  }
};

const login =  async (request, response) => {
    try {

        const {username, password} = request.body;

        //find the username in database
        const user = await User.findOne({username:username});

        if(!user) {
            response.json({
                error: "Invalid credentials"
            });
            return;
        }

        //check password

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            response.json({error: "Invalid credentials"});
            return;
        }

        //save to session

        request.session.userId = user._id;
    
    response.json({message: "Logged in succesfully"});
    }
    catch(error) {
        response.json({error: error.message} );
    }
}

const logout = async(request, response) => {
    request.session.destroy((error) => {

        if (error) {
            response.json({message: error.message});
            return;
        }

        response.clearCookie("connect.sid");
        response.json({ message: "Logged out succesfully"});
    })
}
export  {register, login, logout} ;