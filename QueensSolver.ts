import { chromium } from 'playwright';
import { parseHtml } from 'tinysoup';
import ntc from "ntc";

import { getRGBFromStyle, getHexFromRGB } from './helpers/colors';

type Cell = {
    color: string,
    r: number,
    c: number
}

// Uses Playwright to extract HTML from the `SITE`.
const SITE = "https://queensgame.vercel.app/community-level/";
const LEVEL = 542;

const getHTML = async () => {
    const browser = await chromium.launch();
    const page = await browser.newPage();

    await page.goto(`${SITE}${LEVEL}`);

    const html = await page.content();
    await browser.close();

    return html;
}

const getQueensBoard = async () => {
    const html = await getHTML();

    const doc = parseHtml(html);
    const boardElem = doc.selectOne(".board");

    if (!boardElem) {
        throw new Error("Unable to find board element.")
    }

    // All boards are square.
    const n = Math.sqrt(boardElem.children.length)
    const board = Array.from({ length: n}, () => new Array<Cell>());

    for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
            const element = boardElem.children[n * r + c];

            // @ts-ignore
            const rgb = getRGBFromStyle(element.attributes.get("style"))
            const hex = getHexFromRGB(rgb)
            const color = ntc.name(hex)[1]

            board[r][c] = {
                r, 
                c,
                color
            }
        }
    }

    return board;
};

const board = await getQueensBoard();
console.log(board)
