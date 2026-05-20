// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Donation{
    function add(uint256 a , uint256 b) external view returns (uint256){
        return a+b ;
    }

    function subtract(uint a,uint b) external view returns(uint256){
        if(a>b){return a-b;}
        return b-a;
    }

    function multiply(uint a , uint b) external view returns(uint256){
        return a*b ;
    }

    function divide(uint a , uint b) external view returns(uint256){
        if(a>b){return a/b;}
        return b/a ;
    }

}