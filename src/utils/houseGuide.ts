export const guide = {
    name: "The House App",
    whoHeading: "For schools, clubs, and youth groups.",
    whoLede:
        "Use The House App to award points, share events, and track team standings throughout a school year, camp, or youth retreat.",
    audiences: [
        {
            title: "Schools with a house system",
            icon: "school",
            text: "Boarding and day schools that already run houses get one place for points, standings, events, and news, instead of a spreadsheet and a bulletin board.",
            examples: [
                "Weekly house point totals",
                "Sports day and house competitions",
                "End-of-year house cup",
            ],
        },
        {
            title: "Teachers and house leaders",
            icon: "users",
            text: "Award points the moment something good happens, post announcements to your house, and keep a calendar for leaders and staff.",
            examples: ["Points for good work in class", "Reminders before a house event"],
        },
        {
            title: "Students",
            icon: "trophyCup",
            text: "Check standings, see why points were awarded, and find the next chance to earn more for their house.",
            examples: ["Live standings", "House directory", "Point history"],
        },
        {
            title: "Camps, clubs, and youth groups",
            icon: "heart",
            text: "Church youth groups can award points for games and service projects. Camps and clubs can track standings by cabin or team.",
            examples: ["Youth group nights", "Summer camp cabins", "Color wars", "Club teams"],
        },
    ],
    notFor: [
        "Tracking individual grades. That is what The Grades App is for.",
        "One-off events with no ongoing teams. The Signups App may fit better.",
    ],
    features: [
        {
            slug: "points",
            title: "Points and standings",
            icon: "trophy",
            summary: "Award points as they are earned and show live standings to everyone.",
            sections: [
                {
                    heading: "Award points in seconds",
                    body: "Pick a house, enter the points, and add a reason. Points can also be taken away when needed. Every award shows up in the house's point history with the reason attached, so students see what they earned and why.",
                },
                {
                    heading: "Point options",
                    body: "Admins can set up reusable point options for things that happen often, like a merit or a competition win. Each option sets what it does, which questions to ask when someone awards it, and the reason people see in the history.",
                    points: [
                        "Fixed amounts for common awards",
                        "Questions asked when awarding",
                        "A preview before you save",
                    ],
                },
                {
                    heading: "Standings everyone can see",
                    body: "The standings page ranks every house by total points and updates as points come in. Each house has its own page with its colors, motto, members, and full point history.",
                },
            ],
        },
        {
            slug: "games",
            title: "Games and brackets",
            icon: "swords",
            summary:
                "Run competitions with leaderboards or brackets, then crown a winner on the podium.",
            sections: [
                {
                    heading: "Leaderboard games",
                    body: "For events where every house scores, like a quiz night or sports day, run a leaderboard game. Add points to each house as the event goes and put the leaderboard on a big screen.",
                },
                {
                    heading: "Bracket games",
                    body: "For head-to-head events, set up a bracket. Houses advance round by round until one is left.",
                },
                {
                    heading: "Podium and cheers",
                    body: "When a game ends, show the podium with the top houses. Students can send cheers for their house while the game is running.",
                },
                {
                    heading: "Archives",
                    body: "Finished games are archived with their results and stats, so you can look back at past seasons.",
                },
            ],
        },
        {
            slug: "announcements",
            title: "Announcements",
            icon: "megaphone",
            summary: "Send updates to the whole school or only the people who need them.",
            sections: [
                {
                    heading: "Reach the right people",
                    body: "Post an announcement to everyone or to the people it is meant for. It shows up in the app, and people can get a notification.",
                },
                {
                    heading: "Notification settings",
                    body: "Each person chooses which notifications they want from their account settings, so important updates are not buried.",
                },
            ],
        },
        {
            slug: "calendars",
            title: "Calendars",
            icon: "calendar",
            summary: "Separate calendars for students, leaders, and staff, all in one place.",
            sections: [
                {
                    heading: "One calendar per audience",
                    body: "Keep student events, leader meetings, and staff dates on their own calendars. People only see the calendars they belong to.",
                },
                {
                    heading: "Event details",
                    body: "Each event has its own page with times and details, and the people who manage a calendar can edit events from there.",
                },
            ],
        },
        {
            slug: "members",
            title: "Members and guests",
            icon: "qr",
            summary:
                "Add your whole school quickly, invite guests with a QR code, and archive the year when it ends.",
            sections: [
                {
                    heading: "Add people your way",
                    body: "Add users one at a time, use quick add for a class list, or sign people in through your Origami Systems organization.",
                },
                {
                    heading: "Invite guests with a QR code",
                    body: "Create a QR code that lets many new people join at once, securely. Show it on screen or print it for a parents' evening.",
                },
                {
                    heading: "Archive when the year ends",
                    body: "Archive houses, users, and games instead of deleting them, so your history stays available while the new year starts clean.",
                },
            ],
        },
    ],
} as const;
export type Feature = (typeof guide.features)[number];
