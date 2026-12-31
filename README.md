# API Playground

Small demos I built to learn how APIs work.

## What is an API?

API stands for **Application Programming Interface**.

When a client (like my browser) wants something from another system's
server, it doesn't reach into that server directly. Instead, it calls an
API: a set of rules and addresses that tells it how to ask. The API takes
the request, gets what's needed, and sends back a response.

The API is set up by whoever owns the server, so it lives on the server
side. The client only needs to know how to ask.

Think of a restaurant: I'm the client, the kitchen is the server, and the
API is the waiter.

## How a call works

client -> request -> API -> server -> response -> client

- **Request**: a URL plus a method, like GET ("give me something")
- **Response**: a status code (200 = success) plus data, usually JSON

## Types of APIs

By style:
- **REST**: the most common. URLs and HTTP methods, usually JSON
- **GraphQL**: the client asks for exactly the fields it wants
- **SOAP**: older, XML-based, strict rules
- **gRPC**: fast and binary, mostly service to service
- **WebSocket**: a connection that stays open for live updates

By who can use them:
- **Public (open)**: anyone can use them, sometimes with a key
- **Partner**: shared with approved companies
- **Private (internal)**: used inside one company

## Demo: Advice Box (advice-box/)

A page with a button. Click it and the page calls the Advice Slip API
(https://api.adviceslip.com/advice), then shows the advice on screen.

- `index.html`: the page
- `script.js`: sends the request and displays the response
- `style.css`: looks, including a dark mode toggle

**Live demo:** https://ryputtam.github.io/api_playground/advice-box/