import axiosClient from "@/axios";
import { defineStore } from "pinia";


export const useAuthStore = defineStore('auth', {
    state : () => ({
        user : null as null ,
        token : localStorage.getItem('token') || null,
        notifications : [] as string [],
        
    }),

    getters: {
        isAuthenticated: (state) => !!state.token,
    },
    
    actions : {

        async register (data:any){
            try {
                
                const response = await axiosClient.post(`/register`, data);
                this.user = response.data.user;
                this.token = response.data.token;
                localStorage.setItem('token', this.token)

            } catch (error) {
                console.error('register failed',error)
            }
        },

        async login (credetails:any) {
            try {
                const response = await axiosClient.post('/login', credetails);
                this.user = response.data.user;
                this.token = response.data.token;
                localStorage.setItem('token', this.token);
            } catch (error) {
                console.error('login failed',error)
            }
        },

        async logout (){
            try {
                const response = await axiosClient.post('/logout')
                this.token = null
                console.log('Logged out:', response.data)
                // Clear token after logout
                localStorage.removeItem('token')
                this.notifications.push('You have logged out')
              } catch (error) {
                console.error('Logout failed', error)
            }
            
        },
    }
})