import { Card, Container, Row, Col, Image } from "react-bootstrap";
import duneImage from "../assets/images/trending/dune.jpg";
import everythingImage from "../assets/images/trending/everything.jpg";
import infiniteImage from "../assets/images/trending/infinite.jpg";
import jokerImage from "../assets/images/trending/joker.jpg";
import lightyearImage from "../assets/images/trending/lightyear.jpg";
import morbiusImage from "../assets/images/trending/morbius.jpg";

// Data film disimpan dalam array
const movieList = [
  { id: 1, title: "DUNE", image: duneImage, desc: "Sci-Fi action movie" },
  {
    id: 2,
    title: "EVERYTHING EVERWHERE",
    image: everythingImage,
    desc: "Multiverse drama",
  },
  { id: 3, title: "INFINITE", image: infiniteImage, desc: "Action thriller" },
  { id: 4, title: "JOKER", image: jokerImage, desc: "Psychological thriller" },
  {
    id: 5,
    title: "LIGHT YEAR",
    image: lightyearImage,
    desc: "Animation adventure",
  },
  { id: 6, title: "MORBIUS", image: morbiusImage, desc: "Supernatural horror" },
];

const Trending = ({ movies = movieList }) => {
  // Menerima props 'movies', default ke movieList
  return (
    <div>
      <Container>
        <br />
        <h1 className="text-white">TRENDING MOVIES</h1>
        <br />
        <Row id="trending">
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

export default Trending;
