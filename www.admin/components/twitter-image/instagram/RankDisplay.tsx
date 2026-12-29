import { IoCaretDown, IoCaretUp } from "react-icons/io5"
import { TiEquals } from "react-icons/ti"

export default function RankDisplay({
    rank,
    oldRank,
    title
}: Readonly<{
    rank: number,
    oldRank?: number | null,
    title: string
}>) {
    return (
        <div>
            <p className="text-2xl">{title}</p>
            <div className="flex gap-2 items-center">
                <p className="text-7xl font-semibold">{rank}</p>
                {oldRank &&
                    <div className="mt-[6px]">
                        <p className="text-lg">
                        {rank > oldRank
                            ? <span className="text-red-500 flex items-center">
                                    <IoCaretDown/>
                                    {oldRank - rank}
                                </span>
                            : rank < oldRank && <span className="text-green-500 flex items-center">
                                <IoCaretUp/>
                                {oldRank - rank}
                            </span>
                        }
                        {rank == oldRank &&
                            <span className="text-gray-400 flex items-center">
                                <TiEquals className="mb-0.5"/>
                                0
                            </span>
                        }
                        </p>
                        <p className="text-2xl -mt-1">{oldRank}</p>
                    </div>
                }
            </div>
        </div>
    )
}
