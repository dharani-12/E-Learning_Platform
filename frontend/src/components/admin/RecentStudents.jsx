import {
    Avatar,
    Card,
    CardContent,
    List,
    ListItem,
    ListItemAvatar,
    ListItemText,
    Typography,
} from "@mui/material";

const students = [

    {
        id:1,
        name:"Dharani",
        email:"dharani@gmail.com",
    },

    {
        id:2,
        name:"John",
        email:"john@gmail.com",
    },

    {
        id:3,
        name:"Priya",
        email:"priya@gmail.com",
    }

];

function RecentStudents(){

    return(

        <Card>

            <CardContent>

                <Typography
                    variant="h6"
                    mb={2}
                    fontWeight={700}
                >

                    Recent Students

                </Typography>

                <List>

                    {

                        students.map(student=>(

                            <ListItem
                                key={student.id}
                            >

                                <ListItemAvatar>

                                    <Avatar>

                                        {student.name.charAt(0)}

                                    </Avatar>

                                </ListItemAvatar>

                                <ListItemText

                                    primary={student.name}

                                    secondary={student.email}

                                />

                            </ListItem>

                        ))

                    }

                </List>

            </CardContent>

        </Card>

    );

}

export default RecentStudents;