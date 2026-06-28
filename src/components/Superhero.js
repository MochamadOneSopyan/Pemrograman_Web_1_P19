import { Card, Container, Row, Col, Image } from "react-bootstrap";
import antmanImage from "../assets/images/superhero/antman.jpg";
import avengerImage from "../assets/images/superhero/avenger.jpg";
import batmanImage from "../assets/images/superhero/batman.jpg";
import robinhoodImage from "../assets/images/superhero/robinhood.jpg";
import spidermanImage from "../assets/images/superhero/spiderman-cover.jpg";
import supermanImage from "../assets/images/superhero/superman.jpg";

// Menyimpan data superhero dalam array agar mudah difilter
const superheroList = [
  {
    id: 1,
    title: "ANT MAN",
    image: antmanImage,
    desc: "Wider card with natural lead-in",
  },
  {
    id: 2,
    title: "AVENGER",
    image: avengerImage,
    desc: "Wider card with natural lead-in",
  },
  {
    id: 3,
    title: "THE BATMAN",
    image: batmanImage,
    desc: "Wider card with natural lead-in",
  },
  {
    id: 4,
    title: "ROBIN HOOD",
    image: robinhoodImage,
    desc: "Wider card with natural lead-in",
  },
  {
    id: 5,
    title: "SPIDERMAN",
    image: spidermanImage,
    desc: "Wider card with natural lead-in",
  },
  {
    id: 6,
    title: "SUPERMAN HERO",
    image: supermanImage,
    desc: "Wider card with natural lead-in",
  },
];

const SuperHero = ({ movies = superheroList }) => {
  return (
    <div>
      <Container>
        <br />
        <h1 className="text-white">SUPERHERO MOVIES</h1>
        <br />
        <Row id="superhero">
          {movies.map((movie) => (
            <Col md={4} className="movieWrapper" key={movie.id}>
              <Card className="movieImage">
                <Image src={movie.image} alt={movie.title} className="images" />
                <div className="bg-dark">
                  <div className="p-2 m-1 text-white">
                    <Card.Title className="text-center">
                      {movie.title}
                    </Card.Title>
                    <Card.Text className="text-left">{movie.desc}</Card.Text>
                    <Card.Text className="text-left">
                      Last updated 3 mins ago
                    </Card.Text>
                  </div>
                </div>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default SuperHero;
