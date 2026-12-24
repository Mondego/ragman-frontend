# RAGMan Frontend

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](license)
[![Node 22+](https://img.shields.io/badge/node-22+-blue.svg)](https://nodejs.org)
[![Paper](https://img.shields.io/badge/paper-SIGCSE%20Virtual%202024-green.svg)](https://doi.org/10.1145/3649165.3690094)

The chat UI for RAGMan, an open source framework for AI tutors and assistants.

It needs the [RAGMan backend](https://github.com/irisma00/ragman-backend).

![RAGMan chat](./public/screenshots/chat.png)

## Features

* Pick an assistant and chat
* Streamed replies with code, tables and math
* Rate replies and leave comments
* Saved chats, folders and prompts, kept in your browser
* Export your chats
* Light and dark mode
* 22 languages

## Quick start

1. Start the [backend](https://github.com/irisma00/ragman-backend). It has a mock mode that needs no API key.
2. Install [Node.js](https://nodejs.org) 22 or higher.
3. Run the UI:
    ```sh
    git clone https://github.com/Mondego/ragman-frontend.git
    cd ragman-frontend
    npm install
    npm run dev
    ```
4. Open http://localhost:3333.

The UI needs no OpenAI key. The backend makes those calls.

## Run in production

```sh
npm run build
npm start
```

The UI has no login. Add one before you open it to the internet.

## Settings

Copy `.env.example` to `.env.local`.

| Name | Default | Use |
|---|---|---|
| `RAGMAN_BACKEND_HOST` | `http://127.0.0.1:5000` | Backend address |
| `NEXT_PUBLIC_NAME` | `RAGMan` | App name |
| `NEXT_PUBLIC_DISCLAIMER` | none | Text at the top of each chat |
| `NEXT_PUBLIC_MAX_LENGTH` | `1000` | Longest message, in characters |
| `NEXT_PUBLIC_COMMENT_MAX_LENGTH` | `1000` | Longest comment, in characters |

Rebuild after you change a `NEXT_PUBLIC_` setting.

## Docker

```sh
docker compose up --build
```

The container must be able to reach the backend. By default, the backend only accepts calls from its own machine.
Set `RAGMAN_BACKEND_HOST` to its address.

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Citation

If you use RAGMan in research, please cite
[our paper](https://doi.org/10.1145/3649165.3690094):

```bibtex
@inproceedings{ma2024ragman,
  author    = {Ma, Iris and Krone Martins, Alberto and Lopes, Cristina Videira},
  title     = {Integrating AI Tutors in a Programming Course},
  booktitle = {Proceedings of the 2024 ACM Virtual Global Computing Education Conference V. 1 (SIGCSE Virtual 2024)},
  year      = {2024},
  publisher = {ACM},
  address   = {New York, NY, USA},
  doi       = {10.1145/3649165.3690094}
}
```

## Credits

A fork of [ChatBot-UI](https://github.com/mckaywrigley/chatbot-ui) from November 2023.

## License

[MIT](license)
