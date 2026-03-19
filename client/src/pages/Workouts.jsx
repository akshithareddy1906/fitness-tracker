import React, { useEffect, useState } from "react";
import styled from "styled-components";
import WorkoutCard from "../components/cards/WorkoutCard";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DateCalendar } from "@mui/x-date-pickers";
import { getWorkouts } from "../api";
import { CircularProgress } from "@mui/material";

const Container = styled.div`
  flex: 1;
  height: 100%;
  display: flex;
  justify-content: center;
  padding: 22px 0px;
  overflow-y: scroll;
`;

const Wrapper = styled.div`
  flex: 1;
  max-width: 1600px;
  display: flex;
  gap: 22px;
  padding: 0px 16px;
  @media (max-width: 600px) {
    flex-direction: column;
  }
`;

const Left = styled.div`
  flex: 0.2;
  padding: 18px;
  border: 1px solid ${({ theme }) => theme.text_primary + 20};
  border-radius: 14px;
`;

const Title = styled.div`
  font-weight: 600;
  font-size: 16px;
  color: ${({ theme }) => theme.primary};
`;

const Right = styled.div`
  flex: 1;
`;

const CardWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 20px;
  margin-bottom: 100px;
`;

const Section = styled.div`
  display: flex;
  flex-direction: column;
  gap: 22px;
`;

const SecTitle = styled.div`
  font-size: 22px;
  font-weight: 500;
`;

const Workouts = () => {
  const [workouts, setWorkouts] = useState([]); // ✅ always array
  const [loading, setLoading] = useState(false);
  const [date, setDate] = useState("");

  const getTodaysWorkout = async () => {
    setLoading(true);
    const token = localStorage.getItem("fittrack-app-token");

    try {
      const res = await getWorkouts(token, date ? `?date=${date}` : "");
      setWorkouts(res?.data?.workouts || []); // ✅ FIX
    } catch (err) {
      console.error(err);
      setWorkouts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getTodaysWorkout();
  }, [date]);

  return (
    <Container>
      <Wrapper>
        <Left>
          <Title>Select Date</Title>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DateCalendar
              onChange={(e) =>
                setDate(`${e.$y}-${e.$M + 1}-${e.$D}`)
              }
            />
          </LocalizationProvider>
        </Left>

        <Right>
          <Section>
            <SecTitle>Today's Workouts</SecTitle>

            {loading ? (
              <CircularProgress />
            ) : (
              <CardWrapper>
                {workouts.length > 0 ? (
                  workouts.map((workout, index) => (
                    <WorkoutCard key={index} workout={workout} />
                  ))
                ) : (
                  <div>No workouts found</div>
                )}
              </CardWrapper>
            )}
          </Section>
        </Right>
      </Wrapper>
    </Container>
  );
};

export default Workouts;
