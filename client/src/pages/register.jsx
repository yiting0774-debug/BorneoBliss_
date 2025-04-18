import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaChartColumn } from 'react-icons/fa6';
import { PiX } from 'react-icons/pi';

export default function Register() {
    return (
        <div style={styles.wrapper}>
            <div style={styles.wrapperLeft}>
              <div style={styles.logo}> 
                <img src='/logo.png' alt=" " style={{width:'50px',marginRight:'10px'}}/>Borneo Bliss
            </div>
        </div>

            <h3 style={{textAlign:'center', fontWeight: 'bold'}}>Register</h3>
            
            <div style={styles.wrapperRight}>
              <div style={styles.card}>
            <h2>Choose Account Type</h2>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>

            <div style={styles.already}>
                    Already registered? <a href="/login">LOGIN</a>
            </div>

            <div style={styles.accOptions}>
                <div style={styles.optionbox}>
                <img src='/logo.png' alt=" " />   
                    <a href="/register_personal"><button style={styles.button}>Personal Account Registration</button></a>
                </div>
                <div style={styles.optionbox}>
                <img src='/logo.png' alt=" " />                   
                    <a href="/register_business"><button style={styles.button}>Business Account Registration</button></a>
                </div>
            </div>
        </div>
    </div>
</div>
    );
}

const styles= {

    wrapper: {
        display: 'flex',
        minHeight: '100vh',
    },

    wrapperLeft: {
        flex:1,
        backgroundColor: 'grey',
    },

    wrapperRight: {
        flex: 1,
        backgroundColor: 'white',
        display: 'flex',
        alignItems: 'center',
    },

    card: {
        padding: '40px',
        borderRadius: '5px',
        boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)',
        width: '100%',
        textAlign:'center',
    },

    already: {
        textAlign: 'center',
        margin: '15px 0',
    },

    accOptions:{
        display: 'flex',
        flexDirection: 'row',
        gap:'15px',
        marginTop:'20px',
        flexWrap:'wrap',
    },

    optionbox: {
        flex: '1 1 45%',
        border: '1px solid #ddd',
        borderRadius:'6px',
        textAlign:'center',
        width: '50%',
    },

    logo: {
        fontSize: '20px',
        fontWeight: 'bold',
    },

    button:{
        padding:'10px 15px',
        border:'none',
        cursor:'pointer',
    }
};

