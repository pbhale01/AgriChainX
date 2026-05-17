// SPDX-License-Identifier: MIT

pragma solidity ^0.8.20;

contract AgriTraceability {

    struct Shipment {

        string shipmentId;

        string productName;

        string origin;

        uint256 timestamp;

    }

    mapping(string => Shipment) public shipments;


    function addShipment(

        string memory _shipmentId,

        string memory _productName,

        string memory _origin

    ) public {

        shipments[_shipmentId] = Shipment(

            _shipmentId,
            _productName,
            _origin,
            block.timestamp

        );

    }


    function getShipment(

        string memory _shipmentId

    )

        public

        view

        returns (

            string memory,
            string memory,
            string memory,
            uint256

        )

    {

        Shipment memory s = shipments[_shipmentId];

        return (

            s.shipmentId,
            s.productName,
            s.origin,
            s.timestamp

        );

    }

}