import { Popover } from "flowbite-react";

type CardProps = {
    cardname: string;
    imgurl: string;
    commanderOnly?: boolean;
};

export default function Card({cardname, imgurl, commanderOnly = false}: CardProps) {
    return (
        <li>
            <Popover trigger="hover" content={
                <img src={imgurl} alt={cardname} className="max-w-3xs"></img>
            }>
                <span>
                    {cardname}
                    {commanderOnly && <><br></br>Banned as Commander Only</>}
                </span>
                
            </Popover>
        </li>
    )
}