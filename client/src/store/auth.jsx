import { createContext, useContext, useEffect, useState } from "react";

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {

    const [token, setToken] = useState(localStorage.getItem("token"))
    const [user, setUser] = useState("")
    const [services, setServices] = useState([])
    const [isLoading, setisLoading] = useState(true)
    const IsLoggedIn = !!token
    const authorizationToken = `Bearer ${token}`
    const storeTokenInLS = (serverToken) => {
        
        setToken(serverToken)
        return localStorage.setItem("token", serverToken)

    }

    //    handling logout 

    const LogoutUser = () => {

        setToken("")

        return localStorage.removeItem("token")

    }


    // JWT AUTHENTICATION  - GETTING USERDATA

    const userAuthentication = async () => {

        try {
             setisLoading(true)
            const response = await fetch("http://localhost:3000/api/auth/user", {

                method: "GET",
                headers: {
                    Authorization: authorizationToken
                }
            })

            if (response.ok) {
                const data = await response.json();
                console.log("user data", data.userData)

                setUser(data.userData)
                setisLoading(false)
            }

            else{
                setisLoading(false)
            }

        } catch (error) {

         console.log(error)
        }

    }

    // to get the data from database 

    const getServices = async () => {
        try {


            const response = await fetch("http://localhost:3000/api/data/service", {
                method: "GET"
            })

            if (response.ok) {

                const data = await response.json()
                console.log(data.msg)

                setServices(data.msg)

            }

        } catch (error) {

            console.log(` frontend error ${error}`)

        }

    }



    useEffect(() => {

        getServices()
        userAuthentication()

    }, [])



    return (<AuthContext.Provider value={{ storeTokenInLS, LogoutUser, IsLoggedIn, user , services,  authorizationToken, isLoading}}>

        {children}
    </AuthContext.Provider>)

}

export const useAuth = () => {
    return useContext(AuthContext)
}
