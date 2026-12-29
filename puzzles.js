// Chess problems from the Lichess puzzle database (CC0), easiest kind first. Six are drawn for each day, one of each kind.
// One problem a line: position, side to move, castling, en passant, then the opponent's last move and the solution.
const PUZZLES = {
  mateIn1: `rn2kbnr/pQ2pppp/2p5/3pq1B1/7P/8/P1P1NPP1/1N2K2R b Kkq - e7e6 b7c8
r1bk1r2/pp2n1Np/4p3/1B1pP3/1b1B4/1P6/P5PP/2KR3R b - - a7a6 d4b6
r1bq2kr/1pp2p1p/p2pp2Q/4n2N/4P3/2NB4/PPP2PP1/2K4R b - - e5g4 h6g7
5rk1/p3P1q1/1p1Q4/5p1p/1PPb1n2/P1N5/7P/B1R3rK w - - c1g1 g7g1
3r1rk1/5p1p/8/2p4P/pbBn1R2/8/PB4P1/7K b - - d4e2 f4g4
4r3/5pkp/5p2/2RR1P2/3p4/3Kr3/2P3PP/8 w - - d3d4 e8e4
r3k2r/ppp2pp1/8/P2NP3/3P2qb/7P/1P4P1/R4R1K w kq - h3g4 h4f2
5k2/2pR4/p4N2/1p6/5P1P/P3n1R1/b3r1P1/1K6 w - - b1c1 e2c2
rnbk3r/pp3pb1/1Np4p/4p1p1/4P3/5N1P/PPP2PP1/2KR1B1R b - - d8c7 b6a8
3r4/p3R3/2p2r1k/6pp/7P/3b1qP1/P2Q1P2/5RK1 b - - d3e4 d2g5
rn1qkb1r/pbppp2p/1p3p2/6Nn/3P3B/4P3/PPP2PPP/RN1QKB1R b KQkq - f6g5 d1h5
2rrk3/p4nQ1/1p2pP1P/8/3p4/P4nP1/2q2PK1/R7 b - - f7h6 g7e7
r1b2r1k/pppBQp1p/5p2/8/q7/3P1P2/1PP2P1P/2KR2R1 b - - c8d7 e7f6
3r3r/1p3ppb/1p5p/kB1p1P2/3NP1P1/b6P/3B4/3R3K b - - a3b4 d1a1
1k1r4/1p6/1p3p2/7p/1P3P2/P6q/Q2p1P2/1R1R1K2 w - - f1e2 h3d3
6k1/6p1/1p2R3/1P6/3P4/6P1/r5rP/4R1K1 w - - g1f1 a2f2
4k3/2p1r1p1/1q5p/p7/2QRpp2/1P2P2P/P1P3P1/7K b - - b6g6 c4g8
3kr3/pppq2r1/2n5/5p1Q/8/2P1R3/PP1R1PPP/6K1 b - - d7d2 h5e8
5k1r/pp2R2r/4Np2/3N1pp1/8/3P2KP/P7/8 b - - f8g8 d5f6
8/pp1k2r1/2pPp3/5p2/P7/1P2nPPK/2R5/3R4 w - - c2d2 g7h7
6rk/pp4qp/2P1p3/2P4Q/4p3/8/P6P/3R3K w - - c6b7 g7g2
r1b2knr/1ppp1ppp/p1q5/2b3Q1/4P3/2NB4/PPP2PPP/R1B1K2R b KQ - c5a7 g5d8
2r2rk1/1b3ppp/4pn2/p2q4/P1Rp4/1B1P2N1/1P3PPP/3Q1RK1 w - - c4c8 d5g2
2k5/7R/2K3p1/P4p2/4p2P/4P3/1r6/8 b - - b2a2 h7h8
8/pp1Qkpp1/4p1p1/P3q3/4r1P1/2p4P/2P2P2/3R1K2 b - - e7f6 d7d8
4r3/5p1p/2p2N2/4n2P/p2B1kP1/2P5/4KP2/8 b - - e8e6 d4e3
2RQ4/5pkp/6p1/8/4P3/7n/4rr1P/3R2K1 w - - g1h1 f2h2
r1bqkb1r/1pppnp2/p1n3p1/3N3p/B2pP2P/5N2/PPP2PP1/R1BQK2R b KQkq - b7b5 d5f6
rn1qkb1r/1b1p1p1p/p3pN1p/1p2P3/8/1B3N1P/PP3PP1/R2QK2R b KQkq - e8e7 d1d6
r1b1k2r/ppqp1pp1/4p3/2b4p/4P1n1/2NB1n1P/PPP2PP1/R1BQ1RK1 w kq - d1f3 c7h2
r2qk2r/ppp1bBR1/2np1n2/4p3/4P3/2P2Q1p/PP1P1P2/RNB1K3 b Qkq - e8d7 f3f5
rn1qkr2/pp2b3/2p3p1/4Qb2/4N3/1B6/PPPP2PP/R1B3K1 b q - b8d7 e4d6
8/R7/5p2/1p1pq3/1kr1p3/4Q1PP/5P1K/8 b - - e5d4 e3a3
rn2R1k1/1q4r1/3p1nQ1/p5N1/1ppP4/2P3P1/PP5P/R5K1 b - - f6e8 g6e8
2kr4/ppp2ppp/2n5/8/1P1PrP2/q4bP1/P3N2P/1R1Q1RBK w - - f1f3 a3f3
rnbq1rk1/pp2bppp/2p1p3/3p4/2PP4/2N1PNP1/PPQ2PP1/R3KB1R b KQ - d5c4 c2h7
rn3r2/ppq3kp/2pp2pQ/4p3/3PP1b1/2N5/PPP2PP1/R3K1NR b KQ - g7h8 h6f8
3r1rk1/3N1p2/2n1pQp1/p6p/2P5/P2R1P2/1P2q2P/3R3K w - - d1d2 e2f1
r2q1rk1/1p1n1pp1/2p1p3/3pN3/3PnP1Q/pP1P1P2/P3N1PP/2R3RK w - - h4d8 e4f2
r1bq1bnr/ppppk1p1/2n3Q1/4P1p1/6pP/2N5/PPP1PPP1/R3KB1R b KQ - c6e5 c3d5
3r2k1/pp6/6Pp/4Q1p1/2P5/P2p2P1/1P3K1q/3R4 w - - f2e3 h2e2
2bqkb1r/4rppp/p1B1pn2/1N6/1ppP4/6P1/1P2PP1P/R1BQ1RK1 b k - c8d7 b5d6
rnbq2nr/pppp1Nb1/4k2p/6p1/4P3/6p1/PPPP3P/RNBQ1RK1 b - - d8e7 d1g4
R5k1/5p2/2p4p/6pN/1r2p3/1b4PB/3nPP1P/6K1 b - - g8h7 h3f5
8/3Qbpk1/6p1/4q2n/1PN2p2/5P2/6PP/3r1B1K w - - c4e5 d1f1
rr4k1/5pp1/8/5QPP/2PB4/p5P1/pq6/K1R5 w - - d4b2 a3b2
r2qkb1r/pp2pppp/2n2n2/2p1N3/2B3b1/2P5/PP1PQPPP/RNB1K2R b KQkq - g4e2 c4f7
8/6k1/p1r1r1p1/2P5/7P/2Q5/6PK/8 b - - g7h6 c3h8
r4rk1/p1p2ppp/2B5/2bp1b2/7q/3p4/PPPN2PP/R1BQRK2 w - - d2f3 h4f2
r1b2rk1/ppp2ppp/8/3Pp1q1/1PB1P2n/P1N2PPn/5B1P/R2Q2RK w - - g3h4 h3f2
1rbqkn1r/1p2bp2/p2p3p/2pPp3/P1P1P1B1/2N2QpP/1P6/R1B2RK1 b k - h6h5 f3f7
1k6/1pp5/3r4/8/4PQp1/pP4P1/P3qP1P/1KR5 w - - f4e3 e2b2
8/5Q1p/p5pk/8/1q3PK1/8/6PP/8 b - - b4b5 f7f8
r3k2r/5ppp/2n1pn2/2Qp4/1p1Pbq2/1B3N2/1PP2PPP/2KRB2R w kq - e1d2 a8a1
r4r2/3q1pk1/5R2/p2pP1Np/n1pP3P/1bP3P1/5P2/RQ4K1 b - - a4c3 b1h7
rn3rk1/pp3ppp/2pbpn2/7q/3P4/2NB1PR1/PPP2P1P/R1B1Q2K w - - g3g5 h5h2
3r3r/ppp1P3/1q1k3p/2b2n2/2BpQ3/3P4/PPP3PP/R1B3K1 b - - f5e7 e4e6
8/1k4p1/1p3p2/pP1Pn3/4P3/1Br1K1P1/P7/7R w - - e3f4 c3f3
r2Rk2r/p1Q2ppp/4q3/1p2P1B1/8/7P/P3nPP1/2R4K b kq - a8d8 c7d8
r3k1nr/ppp2ppp/8/8/4P3/2Pn2q1/PP1P2B1/RNBQ1K1R w kq - d1f3 g3e1
r4rk1/1pb2p1p/2p1n1bN/4P1P1/1q6/3B1QKP/p1P5/3R1R2 b - - g8g7 f3f6
r1b1k2r/ppppqppp/8/3PN3/1b1n4/6P1/PP1PPP1P/R1BQKB1R w KQkq - e5d3 d4f3
6k1/5p1n/Q1bBp2p/2P3p1/3P4/5P1K/6PP/4q3 w - - a6c6 e1h4
8/1p4r1/p4Q1k/P5rp/1P5K/5P2/6P1/8 b - - g7g6 f6h8
5r1k/p1p4q/8/8/2QR3P/2N5/PP3r2/2K3R1 w - - d4g4 h7c2
2kr4/ppp2ppp/2nb2q1/4p2b/2N2n2/2PP3P/PP2BPPN/R2Q1RK1 w - - e2h5 g6g2
2kr1b1r/1p3ppp/5n2/p3N3/1nP3b1/2KB4/PP3PPP/RNB4R w - - e5g4 d8d3
5r2/5p2/p3p2k/2qRQ1pp/P1p5/2P2P2/6PP/1B5K b - - c5d5 e5f6
2b2r2/Q1pn2bk/1p1p4/3PpP2/1PP2n2/2N1B3/3N1KqP/3B1R2 w - - f2e1 f4d3
r3k2r/1p3ppp/p1n2B2/2N1p3/3p2b1/P1q1P3/4KPPP/R2Q1BNR w kq - f2f3 c3e3
r2q1r2/pp1bbpk1/4p2p/2ppP2Q/8/2NBP1P1/PPP2PP1/2K4R b - - f8g8 h5h6
2r5/4R3/8/5r2/1P3p2/1K2k1p1/1P6/5R2 b - - e3d3 f1d1
r5k1/p1p2rR1/bp2Q3/3P4/8/1P6/P4PPP/q4BK1 b - - g8h8 e6h6
5r1k/2p3pp/8/2b2p2/5P2/1B3n1P/PQ2R1PK/4q3 w - - g2f3 e1g1
1k3r1r/3n1Qpp/p7/1p1NP3/2BB1R2/3P2q1/PPP5/2K5 w - - f7d7 g3e1
r5k1/1p3p1p/p1bppB2/4P2Q/P2p4/1B1P2r1/1PP4P/4qRK1 w - - h2g3 e1g3
8/1p4R1/2p5/6Pb/PpBkP3/1P6/2PK4/7r w - - g5g6 h1d1
2kr3r/ppp5/7q/3pPp2/1b1n4/2NB2P1/PP2Q2P/2R1K2R w K - e2f2 h6c1
r4r1k/1b3pqP/pp1Q4/4p3/2Pn4/1P1B3P/PB4P1/1R3RK1 w - - d6b6 g7g2
6k1/4q1pp/2b4N/2P5/p1Q5/R3rP1P/1r4P1/6K1 b - - g8f8 c4g8
r6r/p4ppp/4pk2/2Q5/7P/8/PqP2PP1/R4RK1 b - - h8c8 c5g5
r2k2r1/4R1p1/pnNB1nbp/8/8/2P5/PP3PPP/R2K4 b - - d8c8 e7c7
2k4r/ppp2ppp/2n1p3/7r/1P1P4/P3n1Bq/2P1BP1N/R2Q1RK1 w - - e2h5 h3g2
8/4kp2/2n1q3/2Q5/P6P/6P1/5P2/6K1 b - - e7f6 c5g5
8/3Rk1p1/5pq1/4r3/p5r1/P5pQ/1P1R2K1/8 b - - e7e8 h3h8
r4rk1/pb2ppb1/1q6/6PQ/8/2NP1N2/PPnK1PP1/R6R b - - c2a1 h5h7
5r1k/pp4p1/1q3p2/3Qb1p1/1P1N4/2P1R3/3r1PPP/5RK1 b - - e5d4 e3h3
r1bq1rk1/1p3p2/p1nbpn1Q/3p3P/3P4/2NB1N2/PPP2PP1/R3K2R b KQ - f6g4 h6h7
r3r1k1/1p3pp1/p2b1n1p/2pp4/P7/2PP1n1q/BP3P1N/RNBQ1R1K w - - d1f3 h3h2
r3k2r/p2b1pp1/2p5/3p1P1q/3N2n1/2N1P1b1/PP1B2Q1/R4RK1 w kq - g2g3 h5h1
6n1/3k4/p2p4/Pp1Kp1Np/1P2P3/6PP/8/8 w - - g5h7 g8e7
r2q3k/pp1bBQ1p/6p1/5p2/P2Pp3/2P5/5PPP/4R1K1 b - - d8e8 e7f6
2n2r1k/6b1/2RN3p/qP1QPpp1/5P2/4B3/6PP/6K1 w - - d6c8 a5e1
2r1k1nr/p1qnb1p1/2p1p1p1/2PpPp2/NP1P4/8/4BPPP/R1BQ1RK1 w k f6 e5f6 c7h2
6r1/R5pk/5R1p/8/6P1/p2pB1KP/r4P2/5b2 b - - d3d2 f6h6
2rk1b1r/3n2pp/5n2/1p1bp3/8/B3Q1P1/3PPP1P/RN4K1 w - - a3f8 c8c1
r4rk1/pp3p1p/6p1/2pNb2n/2B1P3/7q/PPP5/R1BQ1RK1 w - - d1f3 h3h2
8/2p1P3/1p5R/1k4p1/4Nn2/P4P1P/1r5K/8 w - - h2g3 b2g2
1k6/1p4pp/p1bp4/2pq4/6Q1/2B3P1/PP5P/5RK1 w - - f1f2 d5h1
r3k2r/2p2p2/p2pqn1b/1p2p3/P2nP3/1BNP1bRP/1PP2P1B/R3KQ2 w Qkq - b3e6 d4c2
5k2/8/3RPnp1/2pPpB2/2P1P2K/8/6r1/8 w - - f5h3 g6g5
6k1/1p4pp/4pp2/8/2P2PPn/P2Nb1nP/1P6/2NB1K2 w - - f1e1 h4g2
2r1k2r/pp1n1pp1/1q2p1bp/3NB3/3P2P1/7P/PPPn1P2/2KR1B1R w k - d5b6 c8c2
8/p4p2/5b2/1k1p1Pn1/4p1B1/1NP3K1/PP6/8 b - - b5c4 g4e2
4r1k1/ppp3p1/3n1p1p/3p4/3P2N1/P1PQ1PPq/2P1r2P/4R2K w - - e1e2 h3f1
8/8/4k3/5R2/6P1/P2pp3/6r1/3BK3 w - - f5f1 d3d2
r3k2r/ppB2ppp/2n1p3/8/QbqPn3/4PN2/PP2KPPP/1R3B1R w kq - e2d1 e4f2
r7/4r3/4pp1p/3k4/1R1R4/p1P4P/5PP1/6K1 b - - d5e5 b4b5
r2qkb1r/3b1ppn/1p1p2np/pPpPpN2/P1P1P3/2N1B3/4BPPP/R2Q1RK1 b kq - g6e7 f5d6
r2qr3/1pp1bpp1/p2p3k/4n2n/4P3/1PN4Q/P1P2PPP/R1B2RK1 b - - h6g6 h3f5
6k1/7p/2pNP1p1/1pPp2b1/1P1q4/5Q2/5KR1/8 w - - f2g3 d4h4
5rk1/1R4pp/p1Qp1q2/4b3/1P2n3/P3n2P/5PP1/5RK1 w - - f2e3 f6f1
rnbqkb1r/pp2nppp/4p3/1Bp1P3/3pN3/5N2/PPPP1PPP/R1BQK2R b KQkq - c8d7 e4d6
r7/4k1R1/3b3N/p3pP2/1pppn2P/8/NPP5/1K6 b - - e7f6 g7f7
r1b3kr/p3Qppp/1q2pn2/1B1pN3/3P4/8/PP3PPP/R3K2R b KQ - b6b5 e7f7
r2q1b1r/pp1nk1p1/2p1pnQ1/6p1/3P4/5NN1/PPP2PPP/4R1K1 b - - h8h6 g3f5
6k1/1p6/p1b1pQ2/4P2p/1P1P3N/P5PK/8/5q2 w - - h3h2 f1h1
5RQ1/3b2b1/2n1pkp1/1q2p3/5P2/2PN4/1P1BK3/8 b - - g7f8 g8f8
6r1/pp3R2/4k2p/3pP1r1/5R2/2P1P3/PP5K/8 w - - f4f2 g5h5
2r2k2/2b1Rp2/1p6/p7/3p1PKQ/P2N4/1PP3q1/8 w - - g4f5 g2g6
5k2/2R5/5K2/5P2/6P1/8/2p5/6r1 b - - g1g4 c7c8
8/p4p1k/1p1p1p2/2pP1R1p/2P1q3/2P3r1/P2Q4/5RK1 w - - g1h2 e4h4
8/5Qpk/p6p/1p1Pp3/1qn1P3/4BP2/P5PP/2R3K1 w - - c1c4 b4e1
1kRr4/pp3p1p/3Nppr1/3q4/8/bP3Q1P/P4PP1/2R3K1 b - - d8c8 c1c8
r3kbr1/ppp2p1p/3p4/8/2BPPn1q/1NP2Ppb/PP4R1/R3B1QK w q - g2g3 h3g2
8/ppk4r/3bn3/5R2/4B1r1/P3P3/1PP2P1p/3R3K w - - d1d6 g4g1
rn2k1nr/pp4p1/1bp3Bp/4P3/8/2N2P1q/PP3P2/R2Q1RK1 b kq - e8e7 d1d6
8/7p/2p4p/2b2p2/1r1p1N1P/R3kPP1/8/6K1 b - - d4d3 a3d3
6k1/p4p1p/1r2p1p1/3p4/2qR4/r1P2P2/KP4PP/1RQ5 w - - a2a3 b6a6
8/1p5R/3p4/P1k1b3/1pP1R2p/1Pr5/3K4/8 b - - c3b3 h7c7
r5r1/pp1bk2p/2n1p3/3p1pBB/PbpP3P/2N1P3/5P1K/2R3R1 b - - e7d6 c3b5
r3kb1r/p1p2ppp/4p3/1P1q4/Q7/2K5/PP3PPP/RNnB3R w kq - d1f3 d5d3
4r1k1/p5p1/2pQ3p/P7/3KBPb1/2P3P1/P2q3P/R6R w - - d4c5 d2c3
r3k2r/ppp2p2/2p5/P3P1b1/3PNp2/2P2Qpq/1P3P1P/R4RK1 w kq - f2g3 h3h2
8/p5p1/1p4pk/1P6/1Nrp1PP1/P2R4/2P2PK1/4r3 b - - e1e4 d3h3
2kr4/pp3p2/2p1p3/4P1QP/2B1b3/2P5/PP3qP1/2K4R w - - h1f1 f2c2
1qbk1Q2/1p3pp1/2n1pb1p/8/2N1P3/6P1/rPP2PBP/5RK1 b - - d8c7 f8d6
r1b1rnk1/pp1q1p2/1b2pQnP/2ppP1B1/3P4/8/PPP2PP1/RN2K2R b KQ - f8h7 f6g7
r2q4/p4rb1/2Q2pk1/2p2bp1/8/2P2N2/P1P2KP1/R1B4R b - - a8c8 f3e5
1r3rk1/6bp/R1b1p1p1/3q1p2/1p1P4/2B3P1/1P2NP1P/3Q1RK1 w - - e2f4 d5h1
rr5k/4B1pp/2p5/p5N1/Pp1pQ3/3P3P/2P2qP1/R6K b - - h7h6 e4h7
2k3rr/1pp2p1p/p1p4Q/5p2/3Pq3/8/PP4PP/RN3RK1 w - - h6f4 e4g2
3r3k/1pp3p1/p6p/3K1R2/3P4/2Q5/4q1PP/5R2 w - - d5c5 e2b5
r4rk1/2pp1pp1/p6p/1p1N2RQ/4P3/1q4PK/8/4R3 b - - h6g5 d5e7
4N1k1/1p3ppp/2p5/1pb2b2/7P/1Pn2P2/rKP1B3/3R3R w - - b2c3 a2c2
8/p7/1p1r3p/6Rk/1P5P/5qP1/P3RP1K/2Qr4 b - - h6g5 c1g5
1r3rk1/p1p2p2/8/3P1Qp1/2n3Bp/2p1q3/PPK3PP/1N1R1R2 w - - b1c3 b8b2
3rr1k1/pp1q1ppp/5n2/8/8/2b2Q2/PPP2PPP/R1BR2K1 w - - d1d7 e8e1
5q2/8/8/8/3R1K2/8/3R1Pk1/8 w - - f4e3 f8f3
r1bqkb1r/pppp1R1p/8/7Q/4P3/8/PPP1n1KP/RNB5 b kq - h8g8 f7g7
6Q1/5pkB/p2qp3/2p5/2Pb1P2/P7/6K1/8 b - - g7f6 g8g5
r1b2rk1/1pp2p1p/p3pQpB/4P3/2q5/8/PPnK1PPP/R6R b - - f8d8 f6d8
2kr2r1/p4p2/1p5p/2p1Pp1P/2Pp1P1Q/3P1q2/PP6/1K1R2R1 w - - g1g8 f3d1
4r3/k1pN4/1p2P2p/1p6/4RQb1/1B3qPp/P4P1K/8 w - - f4g4 f3g2
8/2k1Rp1p/2p3p1/2Nb4/1K1B3r/2P5/r4P2/8 b - - c7d6 e7d7
4R3/p4pkp/2Q3p1/3p4/1P6/PP4P1/4p2P/3q3K w - - h1g2 d1f1
8/8/8/6p1/1R3k1p/7P/2r3P1/6K1 b - - f4g3 b4g4
2r5/1p3R2/p2R4/4p3/4k1p1/P3PP2/1P2K1P1/7r b - - g4f3 g2f3
4r3/1pp1kp2/1b2P2Q/5p2/2q2P2/r5P1/4R1P1/3R1K2 b - - a3e3 d1d7
2kr1b1r/ppp2ppp/1n3q2/2n5/3Np3/1NQ1P2P/PPP2PPB/2KR3R b - - c5a4 c3c7
8/8/8/3p4/p2Pb3/P3Kpk1/1P1B1R2/3r4 w - - d2c3 d1d3
r1b1k2r/pp1nb2p/1q2N1p1/3p1B2/3P1P2/6P1/PP5P/R1BQ1RK1 b kq - g6f5 d1h5
r3kb1r/p3nppp/b1p1p3/PqppP3/3P4/2P2N2/1P3PPP/RNBQK2R w KQkq - d1a4 b5e2
r2qk2r/ppp1n1Qp/3b4/3pp3/3P4/2P5/PP1N2PP/R1B2RK1 b kq - e7g6 g7f7
8/1pQ1bpp1/r3pk1p/3p4/3P3N/4P1P1/Pq3PP1/5RK1 b - - g7g5 c7e5
8/8/p1p5/3pbp2/P3k1r1/1P1R2P1/2P1NK2/8 b - - c6c5 d3e3
r4rk1/pQ3ppp/2n1p3/3p4/1P1Pn3/P3PNP1/2q2PP1/3RKB1R w K - f1d3 c2f2
r1b4r/ppp2p2/3bkp1p/3Np3/1n2P1BN/8/PPP2PPP/R4RK1 b - - f6f5 g4f5
8/5p1k/5P2/5K2/1r4P1/8/1p6/1R6 b - - h7h6 b1h1
r3k1nr/pppb1ppp/2n5/8/8/5N2/PqPQPPPP/RN2KB1R w KQkq - d2c3 b2c1
8/5p1k/p2N2p1/4Q3/P3P3/1q4pP/6P1/6K1 w - - g1f1 b3d1
7r/Q4pp1/3bkn1p/2pb4/4p3/1P1P1Pq1/PBP4N/RN1Q1R1K w - - d3e4 g3h2
2kr3r/pbpp1p1p/1p4p1/3P4/2PbNPnq/P2B4/1P4PP/R1BQ1R1K w - - g2g3 h4h2
2r1k2r/4pp1p/3p2p1/pq1N2Pn/1p1QP2P/5P2/PPP4R/1K1R4 b k - e8g8 d5e7
4r1kR/8/8/pp3K2/1p1r4/8/P2n1P2/7R b - - g8f7 h1h7
5k2/ppp2p1p/5Q2/5K1P/3Pr3/1B4P1/P7/2q5 b - - e4e1 f6f7
r1bqk2r/ppp1bpQp/6p1/4p1N1/3P1n2/1P6/1PP2PPP/RNB1K2R b KQkq - e7f6 g7f7
r4rk1/ppq2pb1/1nn1P2p/3p1Q2/2p5/2P4P/PPBP2P1/RNB2RK1 b - - f7e6 f5h7
r2q1rk1/ppp2ppp/3p3n/4P1N1/2Bb2b1/8/PPQ2PPP/RN3RK1 b - - d6e5 c2h7
8/p1prqr1k/1p2p1Qp/5p1N/3Pn2P/P1P1P3/2P1K3/6R1 b - - h7h8 g6g8
1r5r/p2nkppp/2Q5/3p1p2/1q6/1P5P/P4PP1/2R1R1K1 b - - e7d8 c6c7`.split('\n'),
  skewer: `2r2rk1/p4ppp/1p1R4/1N2B3/2B1n3/P6P/1P3P2/4KQNq w - - c4d5 c8c1 e1e2 c1f1
7r/p4p2/1pp1kP1p/3p4/1P4Pb/4B2P/P1P3K1/5R2 b - - h4f6 f1f6 e6f6 e3d4 f6g6 d4h8
8/2k5/r4p1p/2Pp3P/7R/2PK1P2/1r6/3R4 w - - d3d4 a6a4 d4e3 a4h4
8/pp3Qpp/2pk4/8/2P5/3q1K2/P3R2P/8 w - - e2e3 d3f1 f3g3 f1f7
3r1k1r/pp4pp/4B3/3N2b1/3Q4/5K2/PPP5/R1B4q w - - f3g4 h1h4 g4f3 h4d4
4k2r/pp3p1p/2n1p1p1/3pP1QP/3q4/1P6/P4PP1/2R3K1 b k - d4e5 g5e5 c6e5 c1c8 e8d7 c8h8
5R2/3B4/2P2kp1/p5rp/4n3/P7/4Pp2/5K2 b - - f6e7 f8e8 e7d6 e8e4
3R4/6pk/8/8/8/6r1/7r/2K1R3 b - - h7h6 d8h8 h6g6 h8h2
2R5/8/8/2k5/1p4r1/1Kp5/8/8 b - - c5d4 c8c4 d4d3 c4g4
8/pp6/7p/8/5P2/1P1k3P/P6r/2R1K3 w - - f4f5 h2h1 e1f2 h1c1
8/pp4Q1/8/3p1pk1/8/1KP5/PP5q/6r1 b - - g5f4 g7c7 f4g5 c7h2
8/Q4Pp1/1p2K1kp/2p5/8/5r1P/8/8 w - - e6e7 f3f7 e7d6 f7a7
8/7p/6pB/2ppk3/2r1n1P1/2P4P/2R4K/8 b - - c4c3 h6g7 e5d6 g7c3
6k1/8/4NR2/4p3/8/3nPKP1/1r5P/8 w - - h2h4 b2f2 f3e4 f2f6
rnb1kb1r/pp3pp1/8/2pp4/7q/1N4n1/PPP1PPBP/RN1QK2R w KQkq - h2g3 h4h1 g2h1 h8h1 e1d2 h1d1
6k1/1pp3pp/8/p1B5/5q2/8/2P2PPP/1K2R3 b - - b7b6 e1e8 g8f7 e8f8 f7e6 f8f4
r7/p1RR4/1p2r2p/2p3p1/5k2/5P2/PP3PKP/8 b - - e6e2 d7f7 f4e5 c7e7 e5d4 e7e2
Nk5r/pp1b2pp/5n2/8/5p1B/2P2B1P/P1K2PP1/7R w - - h1b1 d7f5 c2b2 f5b1
8/P2P4/4R3/3r2p1/r2k3p/4pB1P/8/4K3 b - - d5d7 e6e4 d4c5 e4a4
7R/6kP/5p2/8/1pK5/1P6/7r/8 w - - h8c8 h2c2 c4d3 c2c8
4r3/pp3k2/2r1bp1p/2p3p1/2P5/8/PKP1BBPP/4R3 b - - c6c7 e2h5 f7f8 h5e8 f8e8 e1e6
4n3/p7/1p1p1k2/8/P6R/2rB1p2/2P4P/6K1 b - - f6e5 h4e4 e5f6 e4e8
4r1k1/2p1qpp1/5b1p/8/4PQ2/4B1P1/5P1P/5RK1 w - - f2f3 f6g5 f4f5 g5e3
4B3/5p1p/4p1p1/p7/P5P1/kb2P2P/r4PK1/1R6 b - - e6e5 b1b3 a3b3 e8f7 b3b2 f7a2
1r3rk1/5pp1/q3p2p/pR1pP3/P7/4P3/3Q1PPP/4K2R w K - d2a5 a6a5 b5a5 b8b1 e1e2 b1h1
k1rnn3/6qp/p2pp3/2p2P2/1p2P3/1P1P1N2/PNP1Q3/2K4R w - - b2c4 g7a1 c1d2 a1h1
8/8/1p4pR/3R4/4rp1k/8/1K6/6r1 b - - h4g4 h6g6 g4f3 g6g1
8/5k2/5p2/6p1/1R3KP1/r4P2/8/8 w - - f4f5 a3f3 f5e4 f3f4 e4d3 f4b4
r4k2/p6R/6p1/8/3Bn3/3b2P1/PP3PP1/6K1 b - - a7a5 h7h8 f8f7 h8a8
r7/7p/6p1/2r2p2/kn6/4P1P1/p1N2P1P/R1RK4 b - - b4d3 a1a2 a4b3 a2a8
7k/b4rp1/p6p/P3P2q/8/1R1Q1P2/1P3P2/4RK2 w - - e1c1 h5h1 f1e2 h1c1 d3d8 h8h7
q5k1/5p2/4P3/3nQ1p1/7p/5P1P/6P1/5K2 b - - g8f8 e5h8 f8e7 h8a8
8/6p1/1B3k2/1pp2P1p/4K2P/P7/5bP1/8 b - - f2h4 b6d8 f6f7 d8h4
r4Q2/2k4p/1p1p2p1/8/1PB1KP2/6q1/8/8 w - - f8a8 g3g2 e4e3 g2a8
rr6/p4kBp/1p1K4/1b6/1n6/P2P1P2/1PP1R3/6R1 w - - a3b4 b8d8 d6e5 d8e8 e5f4 e8e2
r4k2/p7/4pp1R/1p5p/N2bPP2/1P3KP1/P6P/8 b - - b5a4 h6h8 f8e7 h8a8 a4b3 a2b3
8/1p6/p7/P6Q/1PK3p1/6P1/4q1kP/8 w - - c4c5 e2b5 c5d6 b5h5
6K1/p7/8/2k1Q3/8/8/8/1q6 b - - c5b6 e5b8 b6c6 b8b1
2q5/5kp1/3BP1n1/1pp5/p7/P4P2/1PP5/1K1R1B2 b - - f7e6 f1h3 e6f7 h3c8
3b4/2r5/3p1k2/1P1PpBp1/2P1P1K1/4B3/8/8 b - - c7c4 e3g5 f6f7 g5d8
8/8/2pQ2K1/8/p3P3/3k2P1/8/2q5 b - - d3e3 d6f4 e3d4 f4c1
7R/8/4k3/8/1b1p4/1K1P4/4r3/8 b - - b4c3 h8e8 e6d6 e8e2
3b4/8/1p1P4/pPp5/P1P2Kpk/1N6/8/8 w - - b3d2 d8g5 f4e5 g5d2 d6d7 d2g5
4B3/p7/7p/1p3k1P/1P6/n5K1/8/8 b - - a3c2 e8g6 f5f6 g6c2
3r4/1p3pkp/6pb/2BBp3/4P3/8/PP3PPP/1K6 w - - d5b7 d8d1 b1c2 d1c1 c2d3 c1c5
8/2k5/1p2R1p1/p6p/P1K2P1P/1P6/8/1b6 w - - b3b4 b1a2 c4b5 a2e6
8/4B2N/p1p3p1/5p2/5k2/P2K1P2/6rP/8 b - - g2h2 e7d6 f4f3 d6h2
4k3/pR4Qp/4p3/7P/1p2b3/b7/5PK1/2r5 w - - g2h2 c1h1 h2g3 h1g1 g3f4 g1g7
8/5p1p/8/p2p4/2k2Q2/7P/q5P1/7K b - - d5d4 f4f7 c4c3 f7a2
8/8/p1p5/1p1pP1pp/1P1P4/2Pk1r1P/R4P2/6K1 b - - d3c3 a2a3 c3d4 a3f3
1r6/p3k2Q/b3p3/3pq3/8/P1p1P1P1/5P2/1R4K1 b - - e7f8 b1b8 e5b8 h7h8 f8e7 h8b8
8/3R4/5pk1/6p1/4K1P1/5P2/8/r7 w - - d7d8 a1e1 e4d4 e1d1 d4e3 d1d8
r7/8/8/6P1/p6K/5P2/1k6/R7 w - - a1h1 a8h8 h4g3 h8h1
3r4/5p1k/2p3pp/7q/4B3/2Q5/P4P2/4K1R1 w - - f2f3 h5h4 e1f1 d8d1 f1e2 d1g1
5R2/8/kp6/2pK4/P6r/1P6/2P5/8 w - - f8d8 h4d4 d5e5 d4d8
5rk1/pp2ppbp/3p2p1/7P/1n1NP1b1/2Q1B3/qPP5/2KR1B1R w - - c3b4 a2a1 c1d2 a1d1
r7/p5R1/1p1p1B1k/2p5/6P1/2P5/r6P/5K2 b - - a2h2 g4g5 h6h5 g7h7 h5g6 h7h2
k6r/1pR4P/p4p2/8/PP1p1P2/1K1Q4/8/q7 w - - b3c4 a1c1 c4b3 c1c7
2r5/8/8/NPk2K2/r4Pp1/8/3R3P/8 b - - a4a5 d2c2 c5d6 c2c8
4r3/p2k1ppp/1pP5/8/5B2/3r2P1/P5KP/2R5 b - - d7e6 c1e1 e6d5 e1e8
r3kb1r/ppp2ppp/2p1b3/6q1/3PQ3/2P5/PP3PPP/RN2KB1R w KQkq - f1c4 g5c1 e1e2 c1h1
7R/8/4p3/3p4/P5k1/r7/5rPK/4R3 b - - a3a4 h8g8 g4f5 g8f8 f5g5 f8f2
6k1/pp1b3r/2p1q1pB/5p2/7Q/8/PPP3P1/7K b - - e6a2 h4d8 g8f7 d8d7 f7f6 d7h7
8/8/1Bk3pP/2Pp1bP1/PP2rK2/3p4/8/3R4 w - - f4f3 f5g4 f3f2 g4d1
2kr3r/ppq2pQ1/3p4/4pP2/1P2P3/2P3R1/P5P1/R5K1 w - - a2a4 c7b6 g1f1 h8h1 f1e2 h1a1
8/7p/6p1/R7/1P6/2P2q2/2k4K/8 b - - c2c3 a5a3 c3c4 a3f3
4N3/1p3p1p/p2p2p1/6k1/P3K1P1/8/3r4/1R6 w - - b1b7 d2e2 e4f3 e2e8
5k1q/1p3p2/p2p4/2pPpNp1/1n2P3/P7/5PPP/1R4K1 b - - b4d3 b1b7 f8g8 b7b8 g8h7 b8h8
8/1p6/6K1/1Pk4p/2P4r/8/R7/8 b - - c5c4 a2a4 c4d5 a4h4
8/5p1p/p2Qp3/8/4k3/2p2PP1/P5K1/2q5 b - - e4e3 d6f4 e3d3 f4c1
8/2k5/2b1P3/8/P1B2r2/1KP5/1P6/3R4 w - - c4d5 c6a4 b3a3 a4d1
8/8/8/4K3/5rk1/8/8/7R b - - g4f3 h1f1 f3e2 f1f4
r1b2r2/ppp3pp/4k3/3p4/1Q1P3q/5N2/PP3KPP/RN5R w - - g2g3 f8f3 f2f3 h4e4 f3f2 e4h1
r2q1r2/pbp2pkp/1p1pp1p1/3P4/7P/3P1QP1/PPP2PB1/R3K2R w KQ - h4h5 b7d5 f3e3 d5g2
1k5r/pB1r1pp1/Pp5p/2B5/5b1P/2P5/6Q1/1R3K2 w - - b1d1 d7d1 f1f2 d1d2 f2f3 d2g2
8/1Pk5/2P4p/2bB2p1/5r2/2K5/8/5R2 w - - f1a1 c5d4 c3d3 d4a1
8/Q2k1p2/3pb1p1/4p2p/4q3/2p4P/5RPK/8 b - - d7c6 a7a8 c6c5 a8e4
2r2k2/pp1b4/4p2R/8/3pB2P/8/PP4P1/7K b - - f8g7 h6h7 g7f6 h7d7
R7/p3k2r/1r3p2/1pp2P2/3p2N1/3P1P2/PP3K1P/8 b - - a7a6 a8a7 e7d8 a7h7
8/ppp2p1k/6pp/8/1P3qP1/P3Rn1P/Q4K2/8 w - - e3f3 f4h2 f2e1 h2a2
5k2/5p2/8/8/7R/r1PK1P1P/2R3P1/3r4 w - - d3c4 a3a4 c4b5 a4h4
r4rk1/1p3p2/p5pp/b1pP2q1/2P1P3/3B1QPb/P1N2P2/1R1R2K1 w - - b1b7 h3g4 f3g2 g4d1
8/4n1k1/4P3/3p2PP/rp1P4/3K4/P3R3/8 w - - e2f2 a4a3 d3c2 a3a2 c2b3 a2f2
r3rk2/pp3p1R/3Np1p1/2p5/2B2nP1/3P3P/PPP5/5K2 b - - e8e7 h7h8 f8g7 h8a8
r3k2r/3b1pp1/p2ppqp1/1P1p4/3P4/2P5/1P2QPPP/R1B2RK1 b kq - d7b5 e2b5 a6b5 a1a8 e8d7 a8h8
1r6/4k1p1/K3p2p/3bP1p1/6P1/4P1BP/5P2/R7 w - - a6a7 b8a8 a7b6 a8a1
8/5k2/4pPp1/1Q1p4/p2P3P/8/6K1/4q3 b - - e1h4 b5d7 f7f6 d7d8 f6f5 d8h4
1q6/5pk1/7p/1p4p1/p2Q1p2/5K1P/1P4P1/8 b - - g7f8 d4h8 f8e7 h8b8
2kr3r/2p5/3p3b/1Q2p2p/4P1qP/3R1nB1/PPP2P2/1K5R b - - d8d7 b5a6 c8d8 a6a8 d8e7 a8h8
8/2R5/r1p4p/2Pk2p1/6P1/4K2P/8/8 w - - c7h7 a6a3 e3f2 a3h3
4kb1r/pprn2pp/2nqp3/3pN3/Q2P1B2/2P3P1/P2N1P1P/R1R3K1 b k - d7e5 f4e5 d6d7 e5c7
5Brk/p4Q1p/6p1/2P1K2R/1P1p4/P3qP2/7P/8 w - - e5d5 e3b3 d5d4 b3f7
q1r3k1/1b3ppp/4p3/4P3/2QPp2B/4P3/1P4PP/5RK1 w - - c4e2 b7a6 e2f2 a6f1
8/P5pk/1B4rp/2P1P3/8/6rP/4R1b1/R5K1 w - - g1f2 g3f3 f2e1 f3f1 e1d2 f1a1
4r1k1/5p2/p2p2b1/1p2p1q1/2r1P3/P1P2P2/1P3Q2/1K1R3R b - - g8f8 h1h8 f8g7 h8e8
8/p2Q1kpp/1p2p3/8/3Pb2q/3B4/PP4PP/5K2 b - - f7f6 d7d8 f6g6 d8h4
4k2r/1p3ppp/2r1p3/1R1n4/2nP4/P4PN1/3B2PP/2R3K1 b k - c4d2 c1c6 b7c6 b5b8 e8e7 b8h8
8/3b4/5p1p/3PpPp1/1p2P1P1/1P3k1P/3K4/5B2 w - - d2d3 d7b5 d3c2 b5f1 d5d6 f1b5
3k3r/ppp5/2np4/4p1pp/4P3/2PP1qPQ/PP3P1P/R3K2R w KQ - h3f5 f3h1 e1d2 h1a1
5R2/8/p1k4p/1p1n2p1/P1nP4/2P1r1B1/2K3PP/1N6 b - - b5a4 f8c8 c6b7 c8c4
8/6Qp/5Pk1/2p5/1p3b2/1P1q3p/1P2rP2/4BK2 b - - g6f5 g7h7 f5f6 h7d3
rnbqk2r/ppp3pp/6n1/2P2p1Q/3Pp3/4P1P1/PP1N1PP1/RN2K2R b KQkq - b8c6 h5g6 h7g6 h1h8 e8d7 h8d8
rnB2rk1/2b1qpp1/2p5/p1Pp2n1/P2Pp3/B1N1P3/5PP1/R2QK2R b KQ - f8c8 d1h5 f7f6 h5h8 g8f7 h8c8
6k1/5p2/p7/4q3/1P1bB3/2pK3P/2Q2P2/8 w - - c2e2 e5b5 d3d4 b5e2
1r3b1r/5P2/2pp4/2n2R1p/1kP2Bp1/8/6PP/2R3K1 b - - c5d3 c1b1 b4c4 b1b8 d3f4 f5f4
8/5pk1/5b2/r7/4Pp2/1b3K2/3R4/2R2B2 w - - f3f4 f6g5 f4f3 g5d2
8/pk6/3r3p/4Q1p1/1P2p3/P5PP/3r1KP1/8 w - - f2e3 d6d3 e3e4 d2e2 e4d3 e2e5
8/4BQbk/2p5/4PK2/3P2P1/2Pq4/1P6/8 w - - f5e6 d3c4 e6d7 c4f7
8/ppp1k3/3p1p2/b3pP1Q/4N3/3P2P1/1PPK1P2/q7 w - - d2e2 a1e1 e2f3 e1d1 f3g2 d1h5
2kr1b1r/Qpp1q1pp/8/3bp1B1/1n6/N2P4/PPPK1P1P/R5R1 b - - e7d6 a7a8 c8d7 a8d8
7r/Q5pp/1r1pbk2/4p1B1/8/3P4/PPP2PqP/R3K2R b KQ - f6g5 a7g7 g5f5 g7g2
8/p3r2p/1p1k2p1/1PpP1r2/2P1R3/1P3K1P/6P1/4R3 w - - f3e3 e7e4 e3e4 f5e5 e4f3 e5e1
8/7Q/3p1kp1/1p6/2b5/2P4P/5PPK/4q3 b - - e1c3 h7h8 f6e6 h8c3
r4k2/1b3p2/4pBp1/p2pP3/5PP1/2PR4/P6K/8 b - - b7a6 d3h3 f8e8 h3h8 e8d7 h8a8
6k1/r3qbpp/p1p2p2/2Pp4/1P5P/4Q1P1/P2N1P2/1R4K1 w - - e3d3 f7g6 d3f1 g6b1
8/5pk1/1bp4r/1p2PPp1/4K3/p2R4/7P/4R3 w - - d3a3 h6h4 e4f3 h4h3 f3g4 h3a3
8/2q5/1pb1ppkp/1P1p2p1/8/4P1P1/2Q2PPK/8 b - - g6f7 c2h7 f7f8 h7c7
6k1/R7/8/6p1/3N4/3PK2b/P3P2q/2R5 w - - d4f3 h2f4 e3f2 f4c1
2k5/1pp2N2/p1p1Rn2/7p/3r2p1/6P1/PPP2PP1/5K2 b - - f6e4 e6e8 c8d7 e8d8 d7e7 d8d4
2k5/ppp5/8/bP5N/5Pp1/P3r1Pn/1B5P/1R3K2 w - - b1d1 e3f3 f1e2 f3f2 e2e3 f2b2
8/5k2/5N2/2n1QP2/8/4K3/8/1q6 w - - e5c5 b1g1 e3e4 g1c5
2r4k/1p1b1pp1/p1pq3p/8/3PB3/1P5P/P1Q2PP1/R5K1 b - - d6d4 a1d1 d4e5 d1d7
8/1Q6/4K1k1/1PP5/8/7q/8/8 w - - e6e7 h3h7 e7d6 h7b7
8/5Rpp/p2Bk1n1/3pP3/5P2/1P3K2/r6P/8 w - - f7g7 g6h4 f3g4 a2g2 g4h4 g2g7
5B2/p6q/4k3/n4p2/1p3Ppb/1P2P1Q1/P5PP/3R2K1 b - - h4g3 d1d6 e6f7 d6d7 f7f8 d7h7
3r4/pR6/1p3k2/6p1/5P2/6B1/P1q3PP/4R2K b - - g5f4 g3h4 f6g6 h4d8
8/p3r1bk/6p1/1p2q3/3p3p/P2P2P1/1P1Q1PB1/2R3K1 w - - g3h4 g7h6 d2c2 h6c1
4r3/p5Rp/1p3p2/4k3/6P1/8/PPr4P/3R2K1 b - - c2b2 d1e1 e5d5 e1e8
2k1r3/pp3p1p/3P1p2/5bp1/1PBR4/P7/3N1PnP/2K5 b - - c8d7 c4b5 d7d8 b5e8
r3bn2/5k2/6pp/3R3N/1P2B3/5P1P/6P1/6K1 b - - g6h5 d5f5 f7e6 f5f8
8/8/p7/2P4p/1Pr1k3/7R/6K1/8 b - - c4b4 h3h4 e4d5 h4b4
2r1r2k/p2n2p1/1p3pB1/6pP/3q2P1/1Q2P3/P4P2/R3K2R w KQ - g6e8 d4a1 e1e2 a1h1
r4rk1/1R3ppp/p1pb4/4q3/P5b1/4B2P/6P1/1B2QRK1 w - - h3g4 e5h2 g1f2 d6g3 f2f3 g3e1
1R6/8/8/p1k4r/P1P2p2/1K2bP2/8/8 b - - e3d2 b8b5 c5d6 b5h5
1r6/5r1k/R6R/5p2/1pp2P2/8/6PP/7K b - - h7g7 a6g6 g7f8 h6h8 f8e7 h8b8
6k1/5p2/6p1/6P1/4PPK1/8/5Q2/7q w - - f2e2 h1h5 g4g3 h5e2
7R/p4p2/3kp3/4q3/1p6/3Q4/PP3r2/K7 b - - e5d5 h8d8 d6e7 d8d5
r2r2k1/p1p2pp1/1p2p2p/8/3Pq3/1B3QP1/PPP3KP/3R4 b - - d8d4 d1d4 e4d4 f3a8
4r3/7p/6p1/1p1k1p2/1PpP1P2/7P/3K1P2/3R4 b - - d5d4 d2c2 d4e4 d1e1 e4f4 e1e8
r1b3k1/pp3p2/4pp2/6p1/2B5/4bP2/PPQr2PP/1K4NR w - - c2c3 d2d1 b1c2 d1c1 c2d3 c1c3
8/5pkp/6p1/2R5/6P1/7r/1R2KN1r/8 w - - c5c7 h2f2 e2f2 h3h2 f2g3 h2b2
6k1/2Q5/2B1K3/8/3pp1q1/8/8/8 w - - e6e5 g4g3 e5f6 g3c7
8/p4pk1/1p2p2p/3pP3/3B4/b2K4/P5PP/2r1N2R w - - h1g1 c1d1 d3c2 d1d4
8/1p3kpp/p1p2p2/7r/1PPB4/6P1/2R2K1P/8 w - - d4e3 h5h2 f2e1 h2c2
r5k1/1p6/p1p1p1bq/1PPp1p2/P2P3r/2N1PB2/4K1P1/2RQ1R2 w - - e2d2 h4d4 d2e2 d4d1
8/2p5/6Rp/7P/1P2k3/5pP1/1r6/5K2 b - - b2b4 g6g4 e4d5 g4b4
8/8/2pQK3/2k1P3/r7/8/8/1q6 b - - c5b5 d6b8 b5c5 b8b1
1k1r4/2p5/2p1p3/P2p4/3Pq1n1/5PP1/1PP1QK2/R6R w - - f3g4 d8f8 f2e1 e4h1 e1d2 h1a1
1r2r1k1/5pp1/p1n4p/2N5/1PQP4/P6P/5PPq/R3RK2 w - - e1e8 b8e8 f2f4 h2h1 f1f2 h1a1
8/8/5kp1/Q6p/6qP/4K3/8/8 b - - g4h4 a5d8 f6f5 d8h4
8/ppp2k2/6bp/3P4/2Pr4/1P5N/P4K1P/6R1 w - - f2e3 d4d3 e3e2 d3h3
8/7Q/5pn1/5kp1/5q2/5P1P/6P1/6K1 b - - f4g3 h7d7 f5e5 d7c7 e5d5 c7g3
3r4/R2P2p1/6k1/6N1/7p/4K3/PP4P1/6r1 w - - g5e6 g1e1 e3f3 e1e6
1QB5/6pk/7p/3K4/4P3/3q4/8/8 w - - d5e5 d3g3 e5d5 g3b8
8/5R2/8/4K1kp/6r1/8/8/8 b - - g4g1 f7g7 g5h6 g7g1
1R2r1k1/p5pp/3B4/8/8/2P2qP1/7P/1R4K1 b - - e8b8 b1b8 g8f7 b8f8 f7e6 f8f3
6k1/4bp2/6p1/1p1Pp3/4P3/5P2/P4K2/2B5 w - - f2e3 e7g5 e3f2 g5c1
4r2k/p2R2pp/4B3/4Pp2/4bP2/1P6/P6r/2R2K2 w - - d7a7 h2h1 f1f2 h1c1
8/ppk5/1r6/5R2/3N2P1/2P2P2/b1K5/8 w - - g4g5 a2b1 c2c1 b1f5
8/5k2/2p1p3/1p4b1/4R1P1/1PB5/2P1K2r/8 w - - e2d3 h2h3 d3e2 h3c3
2r2rk1/2q1bppp/1pN1pn2/1P1p4/8/P2QP1P1/1B3PBP/2R3K1 b - - f6e8 c6e7 c7e7 c1c8
5BR1/2r1kp2/4p3/3p3B/2nb4/8/r4PP1/2R3K1 b - - e7f6 f8g7 f6e7 g7d4
8/8/1p1kp3/3p1p2/8/2QK2P1/PP4r1/8 w - - d3d4 e6e5 d4d3 g2g3 d3d2 g3c3
5Q2/1k6/p3r3/1p6/4K3/8/Pb6/8 w - - e4d5 e6e5 d5d6 b2a3 d6e5 a3f8
5k2/pb6/1p5Q/2p1qp2/2Pp4/3P3N/PP5P/5K2 b - - f8e7 h6h7 e7e8 h7b7
8/pp4pk/7p/8/P1NP1Pq1/1P6/1B3K1P/2R5 w - - c4e3 g4f4 f2e2 f4h2 e2d3 h2b2
6k1/1R5p/p1p3pB/1n2b3/PP6/6PK/5r1P/8 b - - b5d6 b7b8 g8f7 b8f8 f7e6 f8f2
2b4k/p3q1p1/1p3pQp/4p3/1P1rB3/6P1/P4PP1/4R1K1 b - - h8g8 g6h7 g8f8 h7h8 f8f7 h8c8
r7/4k3/2Kp3R/2p5/2P2P1P/p5P1/P7/8 w - - h6d6 a8a6 c6b5 a6d6
r5k1/3r3p/pp4p1/2p5/2P1R3/5pK1/PP3P2/7R b - - g8f7 h1h7 f7f6 h7d7
6Q1/2k5/3p4/3P4/3q1p2/8/5KP1/8 w - - f2f3 d4e3 f3g4 e3g3 g4f5 g3g8
5N2/7p/6p1/5p2/2k1pP1P/R3K3/8/7r w - - f8h7 h1h3 e3e2 h3a3
5k2/2r2ppp/p2b4/1p1B4/2pp4/2PK3P/PP3PP1/4R3 w - - d3d4 d6c5 d4e4 c7e7 e4f3 e7e1
r5k1/3n1p1p/6pP/3p1b2/3P4/8/1P1KPPP1/r1R2BNR w - - f2f3 a1c1 d2c1 a8a1 c1d2 a1f1
8/p1R5/kp4Q1/3pP2p/7P/3P3K/8/q7 w - - e5e6 a1h1 h3g3 h1g1 g3f4 g1g6
1n5r/pp1knppp/N3p3/P2pP3/3P4/7P/P1P2PP1/1R2K2R b K - b7a6 b1b7 d7c8 b7e7 h8f8 e7a7
8/5R1P/1p1k4/p7/8/4Pp1K/8/6r1 w - - f7f3 g1h1 h3g4 h1h7
6k1/4rppp/pp6/2p1q3/P7/2PP3P/1P1Q1PP1/R5K1 w - - g1f1 e5h2 f2f4 h2h1 f1f2 h1a1
8/p4R2/8/P2k3r/4p1Rp/3r4/7K/8 b - - e4e3 f7d7 d5e6 d7d3`.split('\n'),
  fork: `r5k1/5ppp/2P5/pN6/4r3/7P/6P1/2R3K1 b - - a8c8 b5d6 e4e8 d6e8
3r2k1/1pp2ppp/p2R1n2/8/1P2P3/P4PN1/6PP/R5K1 b - - d8d6 e4e5 d6d3 e5f6
1r4k1/3b1pb1/p3q2p/2pNp1p1/2P5/3B1PP1/1r4P1/2QRR1K1 b - - f7f5 d3f5 e6f5 d5e7 g8h7 e7f5
rnbq1rk1/pp2np1p/4p1p1/2p5/2BbPP2/2N2N2/PPPP2PP/R1BQ1RK1 w - - f3d4 d8d4 f1f2 d4c4
5b2/8/7p/1pp1k3/4n2q/3Q3B/P4P2/4R2K w - - h1g2 h4f2 g2h1 f2e1
8/2R4p/2N1p1k1/3b2p1/4r3/6P1/5K1P/8 b - - e4c4 c6e5 g6f6 e5c4
4q1k1/3rp1bp/6p1/8/4Q1P1/4R2P/5PK1/8 b - - e8b8 e4e6 g8h8 e6d7
1r4k1/3n1p1p/3P1ppP/Q1p5/5rP1/2P2N1R/PP2qP2/2KR4 w - - d1d2 e2f1 c1c2 f1h3
r3k2r/pppbqppp/3p4/3P4/QbPn4/2N5/PP1BBPPP/R3K2R w KQkq - a4b4 d4c2 e1d1 c2b4
5rk1/p5p1/2Q1p1rp/8/5P2/7q/PP3PP1/R4RK1 b - - f8f4 c6e8 g8h7 e8g6 h7g6 g2h3
7r/p7/1p2k2P/2p1pn1K/2P1R3/8/P4R2/8 w - - h5g5 h8g8 g5h5 f5g3 h5h4 g3e4
3r2k1/5p1p/5q2/2p5/1b2RNP1/8/1PB2PKP/7R b - - d8d2 e4e8 g8g7 f4h5 g7h6 h5f6
2rqkb1r/pp3ppp/2n1pn2/1N1p1b2/B2P1B2/8/PPP2PPP/R2QK1NR w KQk - b5a7 d8a5 c2c3 a5a7
4k2r/4ppbp/3p2p1/1b1q4/QB3P2/P2P4/6PP/2R1R1K1 w k - a4a7 g7d4 a7d4 d5d4
1r3k2/1P4pp/1nR5/8/2B5/4P1P1/7P/5K2 b - - b6c4 c6c8 f8e7 c8b8
r1b2rk1/1p3p1p/4p1p1/p5Q1/1p2q1N1/P7/5PPP/R4RK1 b - - e4f5 g4h6 g8g7 h6f5
4r1k1/p3q1b1/3p1pp1/8/2PQnR2/1P2B2P/P5P1/5RK1 w - - g1h1 e4g3 h1h2 g3f1 f4f1 e7e3
5r2/p1p2q1k/3p1b2/4p1p1/1P1nP3/P3B1Q1/5PRP/R3K3 w Q - e1f1 f7c4 f1g1 d4e2 g1h1 e2g3
r3kbn1/pb1p1p1r/1p2p3/3qP3/3N1BQ1/2P2P2/PP4KP/RN3R2 w q - g4g8 h7g7 g8g7 f8g7
r6k/5p1p/p1Q1pp2/4q3/4nB2/P4R1P/5PPK/R2r4 b - - e5a1 c6a8 h8g7 a8e4
r5k1/pppb1r2/8/3P2R1/5p2/8/PPP2PPP/4R1K1 b - - f7g7 g5g7 g8g7 e1e7 g7f6 e7d7
2kr1bnr/Bqp2pp1/pp2p1bp/8/1P1N4/2P2B1P/P4PP1/R1Q2RK1 b - - b7a7 d4c6 a7b7 c6d8 b7f3 g2f3
6k1/p2n2pp/6r1/1p1qp3/Pp2p3/3P2P1/1PP2P1P/R2QK2R w KQ - d3e4 d5e4 d1e2 e4h1
8/6bk/p3n2p/1p1NPp2/1Pr2P2/P2K2B1/8/6R1 w - - g1f1 c4d4 d3e3 d4d5
3r4/ppkP2P1/2nR4/7p/8/5K2/PPP3PP/8 w - - d6g6 c6e5 f3f4 e5g6
r5k1/r1p3p1/2q2p1p/3NnPnP/P2pP3/3P2Q1/R1P3B1/R6K b - - a7a4 d5e7 g8h8 e7c6
r6r/ppp5/3p1R2/5P1k/2BnP3/6KP/PP6/8 b - - a8e8 c4f7 h5g5 f6g6
5r2/pQN1r2p/2n2kp1/5p2/8/7P/PP3RPK/2q5 b - - c6d8 c7d5 f6g7 b7e7
4q1k1/pp5p/4rQp1/3pn3/8/2PB3P/PP4P1/4R2K w - - f6f4 e5d3 e1e6 e8e6
r2qkb1r/pp3ppp/2n1p3/8/3PpBb1/P3P3/1PQ2PPP/R3KBNR w KQkq - f1b5 d8a5 c2c3 a5b5
r2q2k1/p2nn1r1/2p4Q/1p1p4/3P4/3P1N1P/PP4P1/R4R1K b - - e7f5 h6e6 g8h8 e6f5
rnbqk1nr/pppp1ppp/8/2b1p3/4PP2/2P5/PP1P2PP/RNBQKBNR w KQkq - f4e5 d8h4 g2g3 h4e4 d1e2 e4h1
3r4/5kp1/4pp2/P1B5/2P3P1/2n3K1/4R3/8 w - - e2c2 c3e4 g3f3 e4c5
4r3/2p2pk1/1p3qn1/p7/2Pp4/PP1P1N1Q/8/1R3R1K w - - h1g2 g6f4 g2g3 f4h3
1r1r2k1/3P2pp/pN3p2/8/4P3/4q1Pn/PR5P/3R1Q1K w - - f1h3 e3f3 h1g1 f3d1
r3kbnr/ppq1pppp/2n5/1B3b2/8/5N2/PPPP1PPP/RNBQK2R w KQkq - f3d4 c7e5 d1e2 e5d4
3r4/pp3pkp/4p1p1/q6n/5P2/2NR3P/PPP1Q1P1/7K w - - d3d8 h5g3 h1h2 g3e2
r2qkb1r/pp1n1ppp/4p3/1B3b2/3Pp3/4PN2/PP3PPP/R1BQK2R w KQkq - f3e5 d8a5 c1d2 a5b5
5rk1/2R2pp1/8/7p/8/p1Q2P2/B5Pq/K7 w - - c7a7 h2g1 a2b1 g1a7
8/1R6/5pk1/7p/4rn1P/5N2/5KP1/8 w - - b7b2 f4d3 f2g1 d3b2
8/1k6/p1p1p3/P1P1P2p/2Q3p1/3r2K1/3r3N/8 w - - g3f4 d3d4 c4d4 d2d4
8/5p2/4p2p/1R3k2/8/3rPKP1/8/8 b - - d3d5 e3e4 f5e5 e4d5
8/5pk1/6p1/pRp5/2Brb2p/PP5P/5KP1/8 b - - d4d2 f2e3 d2g2 e3e4
1r2k1r1/2p2p1p/2p1b3/p2pQ3/P7/qPNPpN2/2P3PP/1K1R3R w - - e5c7 b8b3 c2b3 a3b3 b1a1 b3c3
4rnk1/p1b3p1/1pp4p/2P1P3/1P2QB2/P2B2Pb/1q5P/1R4K1 b - - b2a2 d3c4 a2c4 e4c4
r2qk2r/ppp2ppp/2nbpn2/3pN3/3P1B2/3BP3/PPP2PPP/R2QK2R b KQkq - c6e5 d4e5 d6e7 e5f6
rn3r2/pp2q1bk/2p1Bnpp/8/3PN3/2P2Q1P/PP4P1/R1B2RK1 w - - e4f6 f8f6 f3f6 g7f6
1k1n1b1r/ppp5/3p3p/8/2B1n1Q1/4P3/PPP2qPP/R1B1R2K w - - e1f1 f2f1 c4f1 e4f2 h1g1 f2g4
r1bq2k1/6pp/p7/1p1p4/2p1r3/2P1P3/PP1Q2PP/R4RK1 b - - d8b6 d2d5 e4e6 d5a8
8/Q2r1kp1/5n1p/1p3P2/8/1P4KP/1P6/8 w - - a7c5 f6e4 g3f4 e4c5
6k1/6b1/K7/4pN1P/4P3/8/1pB5/2n5 b - - c1a2 c2b3 g8f8 b3a2
2r3k1/p1q2pp1/1p1R3p/3RP3/5P2/6P1/PP2B2P/7K b - - c7c2 d6d8 g8h7 e2d3 c2d3 d5d3
b2r1rk1/4bppp/pnp1p3/2p5/2P5/1NqPBP1P/P2N2P1/R2QR1K1 w - - e3c5 e7c5 b3c5 c3d4 g1h1 d4c5
r1b1r1k1/1p1p1pPp/p1n5/8/2BBq3/8/PPP3PP/R2Q1RK1 b - - e4d4 d1d4 c6d4 c4f7 g8g7 f7e8
2kr4/pb1p1p1p/8/2p5/2PqP3/1Q1P1BrP/P3K3/1R6 b - - d8e8 b3b7 c8d8 b7b8 d8e7 b8g3
2k5/p1p2R2/2p5/3pp2p/3Pr3/2P3Q1/PP6/2q2N1K w - - g3g7 e4h4 h1g1 h4g4 g7g4 h5g4
1rb2rk1/p3qppp/2p5/3pn3/4PQ2/1PN5/P1P1B1PP/R4RK1 w - - e4d5 e7c5 f4f2 c5c3
r5k1/1pq3pp/p1b5/2pp2N1/P7/1P2P2P/5QP1/R5K1 b - - a8f8 f2f8 g8f8 g5e6 f8e7 e6c7
3b4/1b1P4/p4k1p/2p2B2/1pN5/1P4P1/r4P2/3R2K1 b - - f6f5 c4d6 f5f6 d6b7
6k1/2Rb2p1/1n5p/1p2R3/2p5/3r1NP1/1P3K1P/8 w - - e5e3 d3e3 f2e3 b6d5 e3e4 d5c7
5rk1/5ppp/1p1Rp3/p1q1n3/Q1P5/1P3N2/P4PPP/6K1 w - - d6d2 e5f3 g2f3 c5g5 g1f1 g5d2
5rk1/4R1p1/1p2N3/3p3p/4b3/P6P/6P1/6K1 b - - f8f7 e7e8 g8h7 e6g5 h7g6 g5f7
r2qkb1r/pppbpppp/8/1N1P4/2Q1P3/3n1N2/PP3PPP/R4K1R b kq - d3b2 b5c7 d8c7 c4c7
8/5k1p/2pq2p1/4Rp2/3P3P/4QP2/6PK/1r6 b - - b1d1 e3b3 f7g7 b3d1
1Q6/5ppk/4p1bp/R2pq3/8/7P/1R1Q2P1/4r1K1 w - - d2e1 e5e1 g1h2 e1a5
2r5/2Pkbp2/r6p/pN1p2p1/P2K4/4B1P1/2R2P1P/8 b - - a6c6 c2c6 d7c6 b5a7 c6c7 a7c8
5k2/5pp1/p1n5/1p3P2/6P1/P4K2/BPPr4/4R3 w - - e1e2 c6d4 f3e3 d2e2
2r5/1b2kp2/p3p3/1pr1n1p1/3R3p/P1N2P1P/1PP1BKP1/3R4 b - - e5g6 d4d7 e7f6 d7b7 c5c3 b2c3
5r1k/1Qb2qp1/7p/8/3p4/3N2PP/5PK1/4R3 b - - c7d8 b7f7 f8f7 e1e8 h8h7 e8d8
r1bqkb1r/ppp2p1p/3p1np1/4n3/2P5/2NNP3/PP3PPP/R1BQKB1R b KQkq - e5c4 d1a4 c7c6 a4c4
8/p6p/1p1k4/1P1pppP1/N6P/5N2/3K1Pn1/8 w - - d2d3 e5e4 d3d4 e4f3
7k/p3R1p1/5r2/3B4/4P1Kp/2P1Pn1P/PP6/8 w - - e7f7 f3e5 g4h4 e5f7
2k4q/1pp5/1p1p1p2/3Pp3/1PP1P1n1/P2Q2P1/5PK1/R7 w - - a1h1 h8h1 g2h1 g4f2 h1g2 f2d3
3q4/5k2/1p2p1p1/p1p2p2/2Q1pP2/1P6/P5PK/4R3 w - - c4b5 d8h4 h2g1 h4e1
5rk1/p1p1R1p1/1p3r1p/3q4/3P4/P1PQ3P/1P2R1P1/6K1 w - - e7c7 f6f1 g1h2 d5d6 e2e5 d6c7
8/5k2/p1R3p1/1p1pBb1p/1P1P2p1/P5P1/1KP1r3/8 b - - g6g5 c6f6 f7e8 f6f5
2r2rk1/1p2bpp1/p2pq2p/4P2Q/3R4/3B1P2/PPP3PP/5RK1 w - - e5d6 e6e3 g1h1 e3d4 d6e7 f8e8
8/4r1k1/3Q1b2/5Pp1/6P1/5K1p/8/8 w - - f3g3 f6e5 g3h3 e5d6
5r1k/p5b1/4QN2/1p2P1p1/7p/3n2BP/PP1q1PK1/R4R2 w - - g3h4 d3f4 g2h1 f4e6
2br2k1/4Rpp1/1p1P2qp/p1bB4/2Pp1BP1/1P3Q1P/P6K/8 b - - c5d6 d5f7 g6f7 e7f7
rn2n3/6k1/pp1p1q1p/2pP4/5N2/6P1/PPQ2PKP/3N4 b - - b8d7 f4h5 g7f8 h5f6
3k4/8/5Kp1/2BP1p2/8/5P2/r7/8 b - - a2a5 c5b6 d8d7 b6a5
r3kb1r/pppq2pp/2nppP2/6N1/5P2/2p5/PPP3PP/R1BQK2R b KQkq - g7f6 d1h5 e8d8 g5f7 d8c8 f7h8
3r2k1/5pp1/1p1P3p/pNp1q3/2P5/P4QP1/2n2PKP/3R4 w - - d1d5 c2e1 g2f1 e1f3 d5e5 f3e5
6k1/4bp1p/p5pB/1p2p3/2q1P3/P1Pr3P/1P3QP1/5RK1 w - - f2a7 e7c5 a7c5 c4c5
r1q5/pp1r2kp/2b2p1p/3N4/2Q3P1/8/PPP2P1P/2KR3R w - - d1d2 c6d5 c4c8 a8c8
2k4r/ppp2pp1/5q2/1PN5/r3B2p/2P2P2/1Q6/1K1R4 b - - a4c4 e4b7 c8b8 c5d7 b8b7 d7f6
8/p3R3/2k1P3/5P2/1p1p3P/nPnR2P1/r7/4K3 w - - d3d4 a3c2 e1d2 c2d4
8/6pk/8/1Q1p2P1/p3nPK1/7P/6r1/8 w - - g4f5 e4d6 f5e6 d6b5
r7/p2p1k2/1p2p3/2p1bBR1/2P5/5b2/PP3P2/1K4R1 b - - e6f5 g5f5 f7e6 f5f3
rnb2rk1/pp4pp/4p3/3pPp2/3q1P2/2NP3Q/PP4PP/R1BK1R2 w - - c3b5 d4a4 b2b3 a4b5
3n4/2k2p2/2p1b1p1/2P1p1Pp/1P2P2P/P1n1BP2/3N4/2K2B2 w - - c1b2 c3d1 b2c2 d1e3
1k1r3r/p4p1p/3qpn2/1Q4p1/1P1P4/4P2P/P4PP1/R4RK1 b - - d6b6 b5e5 b6d6 e5f6
2k2q2/1pp3p1/p1p1R3/8/1P1b1Bp1/2PP2P1/3Q3P/r1KR4 w - - c1b2 f8b4 b2a1 d4c3 d2c3 b4c3
2r2rk1/2qbpp1p/p2p2p1/3Pn2P/1p4P1/1N2BP2/PKPQB3/3R3R w - - d2b4 c7c2 b2a1 c2e2
r5k1/3R2p1/p4q1p/4p3/2Q5/7P/5PP1/6K1 b - - g8h7 c4e4 f6g6 e4a8 g6b1 g1h2
r7/pp2kpp1/1q1ppb2/2p5/2P1b3/PP2B3/2P1NP1Q/2KR4 b - - f6e5 h2h4 e5f6 h4e4
r1b1k2r/ppp2p2/3p4/2b1p3/2BnP1Pp/2NPqP2/PPP1Q2B/R3K2R w KQkq - c4f7 e8f7 e2e3 d4c2 e1d2 c2e3
2R5/3rkp2/p7/4P2p/1P1PK1pP/Pb4B1/5P2/8 w - - c8a8 b3d5 e4f5 d5a8
3r2k1/pp2bpqp/4b3/5P2/3pN3/P7/1P3QBP/2R4K b - - e6d5 f5f6 d5e4 f6g7
2k5/8/1p3N2/3R4/4p3/2P5/r7/5b1K w - - f6e4 f1g2 h1g1 g2e4
r2q1rk1/1b3pp1/pp1bp1p1/6N1/3P1n2/1B5P/PP1B1PP1/2RQR1K1 w - - d2f4 d6f4 g5e6 f7e6
r2q1rk1/p4pbp/1p4p1/1N2R2n/3p4/1P1P2P1/PBP2PKP/R2Q4 w - - e5e1 d8d5 d1f3 d5b5
3r2k1/1p2R1p1/p1b3Bp/8/P4PP1/B6P/3r4/5K2 b - - d2a2 g6f7 g8h8 f7a2
1k6/pp3Q1p/3p1p2/2p2q2/P5r1/6P1/5P1P/2R3K1 b - - g4a4 f7e8 f5c8 e8a4
3k1qr1/6bR/p2p2Q1/3Pp1N1/1p2Pp2/5P2/6K1/8 b - - g7f6 g5e6 d8c8 e6f8 g8g6 f8g6
rnb4r/pp3kpp/5q2/3Qp3/1b1P4/2N5/PPP2PPP/R1B1K2R b KQ - c8e6 d5b7 b8d7 b7b4
3rr1k1/pp1n2bp/6p1/2Pppq2/PP1P1B2/2N4P/5PP1/2RQR1K1 w - - f4e3 e5d4 e3d4 e8e1 d1e1 g7d4
r1b1kbnr/pp1p1ppp/4p3/2pP4/qn2P3/P4N2/1PPB1PPP/RN1QKB1R w KQkq - b1c3 b4c2 d1c2 a4c2
3r1r1k/1b3pqp/p3p1n1/6N1/6R1/3B2P1/PpP4P/1K1Q1R2 b - - g6e5 g5f7 g7f7 f1f7
r4rk1/pp1qbppp/3p1n2/2p1p3/3nPPb1/2NPB1PP/PPP1N1BK/R2Q1R2 w - - h3g4 f6g4 h2h1 g4e3
r2q1rk1/1b1pnpbp/p3p1p1/1p6/3BPP2/2P2N2/PP1QB1PP/R4RK1 b - - b7e4 d4g7 g8g7 d2d4 g7g8 d4e4
5rk1/p3q3/1p2pnQ1/6N1/1n5P/8/PP4P1/4R1K1 b - - e7g7 g6g7 g8g7 g5e6 g7g8 e6f8
6k1/2pR1p1p/p7/2b1rp2/P7/2N4P/2P2PP1/6K1 w - - d7c7 e5e1 g1h2 c5d6 g2g3 d6c7
3r1rk1/1p3ppp/p5q1/3n2B1/4p3/P1Nb1P2/1P1Q1KPP/2RR4 w - - g5d8 e4e3 f2g1 e3d2
rn3k2/1pp1q1p1/p3p1B1/4P3/8/2N2r1P/PPPQK3/7R b - - f3g3 d2f4 f8g8 f4g3
8/4Qbk1/2p3r1/2Pp2P1/5K2/8/8/8 w - - f4e5 g6e6 e7e6 f7e6 e5e6 d5d4
4r3/5Rp1/Pp1r4/1P1kp1p1/3n4/3PKP1P/6P1/1R6 w - - f7g7 d4f5 e3f2 f5g7
3r2r1/R3kp2/2p1pp1p/8/4N1P1/4PK2/5P1P/8 b - - d8d7 a7d7 e7d7 e4f6 d7e7 f6g8
rBbqk2r/1p3ppp/p3pn2/8/1b1P4/2N2N1P/PP3PP1/R2QKB1R b KQkq - a8b8 d1a4 b7b5 a4b4
8/8/1N1b2kp/6p1/1p6/1P1Kp2P/6P1/8 w - - d3e3 d6c5 e3e4 c5b6
r5k1/p4pp1/2p2q1p/3p4/4bB2/5PP1/Pr5P/R3RQK1 b - - e4g6 f4e5 f6d8 e5b2
8/1R6/p3r1k1/2p5/6N1/1P3KP1/P1b4P/8 w - - h2h4 c2e4 f3f4 e4b7
8/8/P3N1p1/5p1p/1K4k1/5bP1/7P/8 b - - g4h3 e6g5 h3g4 g5f3
5r1k/1p4p1/1p3q2/1Pp2P2/2PpB1Qb/P6P/8/5RK1 b - - f8e8 g4h5 h8g8 h5e8
3k2nr/1p4pp/pN3p2/8/1b1P2P1/1P2KBq1/PB3P2/2Q5 b - - g3c7 c1c7 d8c7 b6d5 c7c8 d5b4
r1bqkbnr/ppp3pp/8/4p2Q/1n2P3/2NB4/PPP2PPP/R1B1K2R b KQkq - g7g6 h5e5 d8e7 e5h8
6k1/1r6/Q3p2P/p3Kp2/P2P2q1/4B1P1/5P2/7r b - - b7d7 a6c8 g8h7 c8d7
3r3k/p4Qp1/1p5p/8/1P6/P2q2PP/6P1/R5K1 w - - f7a7 d3d4 g1h2 d4a1
1r2k2r/5pbp/p3p1p1/2Q1p3/2P2P2/1Pq4P/P1P3P1/1K1R3R b k - e5f4 c5c6 e8f8 c6d6 f8g8 d6b8
5Q2/p7/2p5/3P3p/4p1k1/PP4b1/4r1K1/8 w - - g2f1 e2f2 f8f2 g3f2
r4rk1/1b2npp1/pq2p2p/1p2N3/3N4/1Q2P3/PP3PPP/2RR2K1 b - - a8c8 e5d7 b6a5 d7f8
6k1/p6p/8/8/3R4/5P2/r5nP/2BK4 b - - a2a1 d4g4 g8f7 g4g2
8/1ppk4/1p1p4/n6q/8/P1PQ1N2/3K1P2/4R3 w - - d3e3 a5c4 d2c1 c4e3
r2qkbnr/p1p2ppp/2pp4/4p3/6PP/5Q2/PPPP1P2/RNB1R1K1 b kq - d8h4 f3c6 e8e7 c6a8
r4qk1/2pb1p2/7p/p2p2pn/8/2PB1PB1/P1PQ2PP/4R1K1 w - - g3c7 f8c5 d2f2 c5c7
8/1q3p1k/p4p1p/1pQ3b1/7N/2P5/PP2r1PP/3R3K b - - g5h4 c5f5 h7g7 f5g4 h4g5 g4e2
8/8/pR1p4/3kp1BP/5p2/r6K/8/8 w - - h3g2 a3g3 g2f2 g3g5
6k1/5p1p/4p3/3p3P/P7/3K1P2/2Q1R2r/6q1 b - - h2h5 e2g2 g1g2 c2g2
3q2k1/5pp1/1pRn3p/p2N4/P2Pp3/1P2P1P1/5P1P/6K1 b - - d6c8 c6c8 d8c8 d5e7 g8f8 e7c8
4R3/1p4p1/5k1p/3p4/8/4BK1P/1r6/8 b - - b7b5 e3d4 f6f7 d4b2 f7e8 b2g7
2r3k1/7p/q3pp2/3n4/2NP4/8/P1Q1KPPP/2R5 w - - c2d3 d5f4 e2d2 f4d3
8/8/8/8/3k2RP/5P2/6PK/4q3 b - - d4e5 g4e4 e1e4 f3e4
r5k1/1b4b1/2p1p2p/pp4pQ/8/P5BP/1Pq3PN/5R1K b - - c6c5 h5f7 g8h8 f7b7
2q2rk1/5pp1/4pn1p/1p6/1nNB4/1P2P1P1/4QPKP/R7 w - - c4d6 c8c6 e2f3 c6d6 d4f6 g7f6
2R2bk1/1p3ppp/p7/7q/4Q3/5P2/PP3BBK/3r4 w - - g2h3 d1h1 h2h1 h5h3 h1g1 h3c8
8/8/4k3/R1P3p1/4n1p1/3p2P1/6P1/4K3 w - - a5a4 d3d2 e1d1 e4c3 d1d2 c3a4
2k4r/1pp2pp1/pb5q/8/3N2n1/P1B1PQP1/1P3P2/3R2K1 w - - g1f1 g4h2 f1e2 h2f3
8/p4p2/3r1pkp/1p1PrNp1/1Pp3P1/Pn3R1P/5P1K/3R4 b - - d6d5 d1d5 e5d5 f5e7 g6g7 e7d5
r2qk2r/pb1p1pbp/2p2np1/4p3/N1B1P3/8/PPP1QPPP/R1B1K2R w KQkq - a4c5 d8a5 b2b4 a5b4 c1d2 b4c5
3r1rk1/1p3p1p/p1n1b1pq/2Q1p3/4N3/6R1/PPP1BP1P/1K4R1 b - - d8d5 e4f6 g8g7 f6d5
r3kb1r/pp3ppp/1q2p3/5b2/1nQP4/4PN2/PP3PPP/R1B1KB1R w KQkq - a2a3 b4c2 e1d1 c2a1
2r2rk1/5pp1/p2qp2p/1p1nN3/8/P5P1/1P2QP1P/2RR2K1 b - - c8c5 c1c5 d6c5 e5d7 c5c7 d7f8
4r3/6k1/1r5R/3b1pP1/1P4n1/2P3P1/3Q2KP/8 w - - d2d5 g4e3 g2f3 e3d5
r2q2k1/p1p3pp/2p2r2/3p4/6b1/1P2P3/P1PP2PP/RN1Q1RK1 w - - d1g4 f6f1 g1f1 d8f6 f1e2 f6a1
2b2rk1/p2qr2p/1p3pp1/3p4/2pP2N1/4PP2/P1Q3PP/1B2R1K1 b - - d7f5 g4h6 g8h8 h6f5
8/8/1R1b2p1/4kp2/1p5P/3PpK2/8/8 w - - f3e3 d6c5 d3d4 c5d4 e3d2 d4b6
r1bq1rk1/ppp2ppp/1b1p1n2/4p3/2BnP3/P1NPBN2/1PP2PPP/R2Q1RK1 w - - f3d4 e5d4 e3g5 d4c3
r1r3k1/1q2bp1p/6p1/1B1pPR2/P5Q1/1P6/2n3PP/1R2B2K w - - e1g3 c2e3 g4f4 e3f5
5nk1/6p1/3np1p1/3p2Pp/3P3q/R1P1QP2/2BK4/8 w - - a3a8 d6c4 d2e2 c4e3
N4k1r/pp2bppp/2n5/4P3/2Q3n1/5Nq1/PPP1K1P1/3R1B1R w - - d1d7 g3f2 e2d1 g4e3 d1c1 e3c4
8/2Nn4/4k1pp/P3p3/1P2K3/2b4P/8/8 b - - e6d6 c7b5 d6c6 b5c3 d7f6 e4e5
8/4p1k1/6p1/2prP1P1/q1pP3P/2Q1K3/1P3R2/2B5 w - - h4h5 c5d4 e3e4 d4c3
5R2/PR6/8/1K5p/7P/3n2k1/8/1r6 w - - b5a6 d3c5 a6a5 c5b7
3r4/6bk/3PN1pp/2Q5/6q1/8/6P1/5B1K w - - e6d8 g4h4 h1g1 g7d4 c5d4 h4d4
1rr3k1/5p1p/p5p1/1pBR1P2/4pbP1/2P4P/PP6/1R4K1 w - - b1d1 c8c5 d5c5 f4e3 g1f1 e3c5
r2qr3/2p2ppk/p2p3p/4pP1n/1p1bP1N1/1P1P3P/1PP3P1/1RBQ1R1K w - - g4h6 h5g3 h1h2 g3f1 d1f1 g7h6
6k1/p2R2pp/2nNrp2/1p6/8/5K1P/PPP3P1/8 w - - d6b5 c6e5 f3f2 e5d7
rn1qk2r/pp3ppp/4pn2/3pN3/1b1P4/2N5/PPPBQPPP/R3K2R b KQkq - d8c7 e2b5 b8c6 e5c6 b7c6 b5b4
8/6pk/4p3/4Rp2/3Pp1q1/6Pp/1P3QKP/8 w - - g2g1 g4d1 f2f1 d1d4 g1h1 d4e5
8/4r1k1/p5pp/1pNR1p2/5b1P/P1P2P2/1PK5/8 b - - e7a7 c5e6 g7f6 e6f4
3r2k1/pp3p1p/2pPbpp1/2P5/n7/3B4/PR3PPP/4R1K1 w - - b2b7 a4c5 b7a7 c5d3
r3k2r/p1p1qppp/8/1p6/QbPn4/2PBBP2/P4P1P/R3K2R w KQkq - c4b5 b4c3 e1f1 c3a1
4k3/R7/4r1p1/3Nnp1p/4p2P/6P1/4K3/8 b - - e6d6 a7e7 e8d8 e7e5
r1bq1rk1/p3bppp/2p2n2/2p1p1B1/4P3/2NP1N2/PPP3PP/R2Q1RK1 w - - f3e5 d8d4 g1h1 d4e5
8/6p1/ppn2p2/2k1pP1r/8/P7/2PN1P1P/3R2K1 b - - h5f5 d2e4 c5c4 e4d6 c4c3 d6f5
r1b1kbnr/pp3pp1/2p4p/q3p3/2B1PP2/2N5/PPP3PP/R1BQ1RK1 w kq - f4e5 a5c5 g1h1 c5c4
r2r3k/2R2pp1/p2N2bp/3R4/p7/P7/5PPP/6K1 b - - g6e4 d6f7 h8h7 d5d8 a8d8 f7d8
8/8/1pk5/p1b3R1/7P/P2p1r2/1PP2p2/2K2R2 w - - c2c3 c5e3 c1d1 e3g5
3rr3/p2k1p2/8/3Q4/PP1P1b1p/4P2P/4K1P1/8 b - - d7e7 d5e4 e7f8 e4f4
8/8/8/Q3N3/3P1P2/4PK2/n1r3r1/3k4 w - - a5b5 c2f2 f3e4 a2c3 e4d3 c3b5
r2q1rk1/ppp2ppp/1bnpbn2/3Np3/1PB1P3/P2P1N2/2P2PPP/R1BQ1RK1 b - - f6d5 e4d5 e6g4 d5c6
r1b1k2r/pp3ppp/2p1pb2/3q4/3P1B2/5N2/PPP1QPPP/1K1R3R w kq - c2c4 d5f5 b1a1 f5f4`.split('\n'),
  mateIn2: `r5kr/pp2p1b1/1q1p4/2pPnbP1/4N3/5P2/PPPBQ2P/R3KBNR w KQ - e1c1 e5d3 c1b1 b6b2
2k4r/pp3p2/2qP2p1/5p2/1P6/PQ4Kn/2p2R1P/R7 w - - f2c2 f5f4 g3g4 f7f5
6k1/p2b1pb1/2p3pp/3nq3/2B1N3/2B2QP1/P4P1P/6K1 b - - d5c3 f3f7 g8h8 f7g8
7Q/1p4pp/p3b2k/4P3/P7/1PPBb1P1/K5qP/5R2 w - - a2a3 e3c5 b3b4 g2a2
6rN/1k2n3/p1b1p3/1p3pB1/P2Q4/2P1n1R1/5q1P/1R3B1K w - - f1g2 c6g2 g3g2 f2g2
6k1/1p2bppp/1q6/pP2Pp2/2Q1b3/P4r2/1B3PPP/R4RK1 w - - g2f3 b6g6 g1h1 e4f3
8/R4pk1/8/1P5p/P5p1/1r3B1P/6PK/8 w - - f3d5 g4g3 h2g1 b3b1
2q4k/1p2Qp1p/4p2b/4P3/2r5/5B1P/8/6RK b - - c4c1 e7f6 h6g7 f6g7
2r2rk1/7p/5nR1/p7/1ppq4/4NP2/PPQ2K1P/6R1 b - - h7g6 c2g6 g8h8 g6g7
4r1k1/p1Q2p1p/1p4p1/1Pp2P2/2Pb4/P3q3/5RPP/5RK1 w - - f5g6 e3f2 f1f2 e8e1
3r2rk/p4p1p/1b2ppq1/8/2P5/1P4R1/P5PP/5Q1K b - - g6c2 f1f6 g8g7 f6g7
b4rk1/p2R2pp/1p2q3/2p5/2P1p3/1B2Pp1P/PP1Q1Pr1/6RK w - - g1g2 e6h3 g2h2 h3f1
7k/1b3R1p/p6P/1p4N1/8/K7/P1r5/2r2q2 b - - f1c4 f7f8 c4g8 g5f7
6k1/5Npp/5n2/1b2N3/1q1P4/p3P1P1/Q4P1P/2r2BK1 b - - b5f1 f7h6 g8f8 a2f7
6k1/R4ppp/3qp3/8/8/1r1r3P/5QP1/4R2K b - - h7h6 f2f7 g8h8 f7g7
5Qk1/5p1p/1q1p2p1/3P4/5B2/7P/1r3PP1/4R1K1 b - - g8f8 f4h6 f8g8 e1e8
8/5R2/2pk4/5P2/p1PPn1r1/P2K4/8/8 b - - e4g3 c4c5 d6d5 f7d7
7k/ppp3p1/4p1Bb/6N1/3n3Q/8/PPP1qBKP/3R1r2 b - - f1d1 g5f7 h8g8 h4d8
r1k1Q3/pp1n1prp/2bBp3/q7/3P4/3BP3/P4P1P/2R2K2 b - - a5d8 c1c6 b7c6 d3a6
6R1/8/8/8/4P3/5k2/4r1p1/5K2 w - - f1g1 e2e1 g1h2 e1h1
2k1r2r/Bppb1p1p/3p2p1/3P4/2B3n1/1QP5/PP1N1PPq/R3RK2 w - - d2f3 h2h1 f3g1 g4h2
5rk1/6pp/1p2p1p1/8/2P5/1Q2B1qP/P1R5/6K1 w - - g1h1 f8f1 e3g1 g3g1
3r3k/6b1/2p3Q1/7p/2B2pp1/1PP1pPqP/1P4P1/5R1K b - - g4h3 g6h5 g7h6 h5h6
r2qkbnr/ppp2ppp/3p4/4N2b/2BnP3/2N4P/PPPP1PP1/R1BQ1RK1 b kq - h5d1 c4f7 e8e7 c3d5
7k/3pbp1P/4p1pQ/3nP1B1/r7/q4N2/5P1P/5RK1 w - - g5e7 a4g4 g1h1 a3f3
3q2k1/1Q4pp/1p6/2bp3r/8/P7/3R2PP/R6K w - - a1d1 h5h2 h1h2 d8h4
1r2n1kb/p1p2p1p/1r4pB/3QP3/2p3P1/q1P2N1P/1P1R1P2/2K4R w - - b2a3 b6b1 c1c2 b8b2
1r3rk1/1Q4pp/p6N/8/4pRb1/3q4/P5PP/R6K b - - g7h6 f4g4 g8h8 b7g7
3r2k1/1p3pp1/pq1b3p/3P4/P7/3Q1N2/1r3PPP/R2R2K1 w - - a1b1 b6f2 g1h1 f2g2
8/pq1p2rk/6p1/3n1R1p/2rPQ3/B1P1P3/P4PPP/6K1 b - - c4c3 f5h5 h7g8 e4e8
2kr1b1r/pppq3p/5n2/4p1N1/2B3b1/8/PPQ2P2/RNB1K2R w KQ - h1g1 d7d1 c2d1 d8d1
3Q4/1p2P1pk/p1b2r1p/5P2/3p1NP1/4pq1P/PP5K/3RR3 w - - d8c7 f3f2 f4g2 f2g2
8/p7/2p5/3pp3/1N4k1/PB1P4/2P2K1r/8 w - - f2e3 d5d4 e3e4 h2e2
3k4/R2P4/8/2p5/3b1Bp1/6P1/2r4P/5K2 b - - c2h2 f4g5 d4f6 g5f6
1Q5R/p5r1/6k1/3P1rpp/7P/Pp1q4/1P6/KR6 w - - h4g5 d3b1 a1b1 f5f1
8/p7/2Q5/kp2p3/8/2P1bP2/KP4PP/3q4 b - - a7a6 b2b4 a5a4 c6a6
2r4k/6p1/pQ5p/6p1/3Pn1P1/1Bq3BP/P4P2/1K1R4 w - - b6a6 e4d2 d1d2 c3c1
4q1r1/pp3p1k/1b2pPpp/8/3p1PRQ/1P3R1P/P7/7K b - - g8h8 h4h6 h7h6 g4h4
7r/kpQ2p2/r2R3p/4pb2/2N1q3/8/PP3P1P/K1R5 b - - h8c8 d6a6 a7a6 c7a5
7Q/p1p5/3p2k1/n5P1/P3rP1R/1KP5/3r4/8 w - - b3a3 a5c4 a3b4 d2b2
r3r1k1/pQN1qppp/5n2/8/1b1p1B2/5B1P/PP3PP1/3R1K2 w - - c7a8 e7e1 d1e1 e8e1
rn1q1rk1/pp1bb1p1/2p1p1N1/5p1Q/2PP4/3B4/PP3PPP/R1B3K1 b - - f8f6 h5h8 g8f7 g6e5
1R6/5pk1/3P4/1P1K1B1p/4Pp2/2r2n2/4R3/1r6 w - - d6d7 b1d1 e2d2 d1d2
7k/1p5p/p2P4/P1p1p3/2P1Pp2/3Q1P2/KPb1B3/2q5 w - - d6d7 c1b1 a2a3 b1a1
5r1k/1p2Np1p/pq3npQ/3p4/4pP2/1P2r1P1/P1P3BP/5R1K b - - b6d6 h6f8 f6g8 f8g8
r3k2r/pQ3pRp/4pn2/3p4/8/PPq5/K7/8 b kq - a8c8 b7f7 e8d8 f7e7
r4k1r/ppp2pp1/3p1q2/2bPp3/4P2p/3B1N1b/PPP1NPKP/R2Q1R2 w - - g2h3 f6f3 e2g3 h4g3
8/p3q1nk/1bp1P1pp/1p1p2r1/6P1/2P2Q2/PPB3P1/4RR1K w - - f3f7 g5h5 g4h5 e7h4
5r2/p6p/6pk/4Q3/3Pp1q1/6R1/P4PKP/2r5 b - - g4f4 g3h3 f4h4 h3h4
2rk3r/pRq1np2/4pNp1/3pQ2p/7P/P7/1P3PP1/5RK1 b - - c7b7 e5d6 b7d7 d6d7
4rk2/5p1p/p7/1P1p2Q1/3P4/2P2bbq/1P5P/RNB3K1 w - - g5g3 e8e1 g1f2 h3f1
r6q/pp2p3/6R1/8/1nB1Nk2/2NP4/PPPK4/R6r b - - h1a1 c3e2 f4f5 g6g5
r7/ppp2p1p/3p1kpN/q7/4r3/5Q2/PP4PP/2B3K1 b - - f6g7 f3f7 g7h8 f7f6
8/4kp2/1R4pp/3P4/4KN2/4P1P1/3r4/4n3 w - - b6a6 f7f5 e4e5 e1f3
1br4k/5p1p/2p2p1B/p3pP2/6rN/2PPQ3/Pq6/R4R1K w - - f1g1 g4h4 e3h3 h4h3
r5k1/6bp/p1p3p1/2NbB1q1/2pQ4/5r2/PP4PP/R3R1K1 w - - e5g7 f3f1 e1f1 g5g2
r2R1k2/1p2b1rp/4QNp1/p4p2/1qP5/8/5PPP/3R2K1 b - - a8d8 d1d8 e7d8 e6e8
6k1/p5p1/2p2p1p/8/PP1P1bN1/2P3qP/6P1/5Q1K w - - f1f3 g3e1 f3f1 e1f1
6k1/pp5p/2b2P2/4n2P/3p4/P1P1q3/2Q1B1P1/5R1K w - - c3d4 e3h3 h1g1 h3g2
6r1/pR6/2pBk3/2P4p/NP2P3/3Pb2P/P6K/3n4 w - - b7a7 e3g1 h2h1 d1f2
3r3r/pp1P2k1/2pQ1p2/P7/8/4q1P1/1P1R2PP/3R2K1 w - - g1h1 h8h2 h1h2 d8h8
2r3k1/pQpb1ppp/1p1p4/3P4/8/P1q4P/6B1/4R2K b - - a7a5 b7c8 d7c8 e1e8
5r1k/p2qr1p1/1pp1p1QR/8/3P2RP/6P1/PP3P2/6K1 b - - g7h6 g6h6 e7h7 h6f8
r1bq2k1/pp3Rp1/2np2Qp/3p4/3Pn3/2P1r3/PPB3PP/R5K1 b - - d8g5 f7g7 g8h8 g7h7
r4rk1/5ppp/p1np4/1ppNp1Bn/4P3/PB1P1q2/1PPQ1P2/R3RK2 w - - d2e3 h5g3 f1g1 f3h1
8/5RN1/4pB2/4P3/1p1bk3/1P4P1/r1n1K2P/8 w - - g7e6 c2e3 e2e1 d4c3
3r2k1/5pp1/1q3b2/2p4Q/2B5/8/3r1P2/2R2RK1 b - - b6d6 h5f7 g8h8 f7h5
r5r1/5p1k/2p3qp/1p1nPR2/p4P2/3Q3P/PPP3P1/2K1R3 b - - g6g3 f5f7 h7h8 d3h7
R4br1/5k1p/3p4/1p1P1N2/1P1NPP1n/7R/6KP/2r5 w - - g2f2 g8g2 f2e3 c1c3
6k1/5RP1/5K2/1p6/5P2/3p4/1r6/8 b - - b2g2 f7f8 g8h7 f8h8
5r1k/1pr3p1/p4bQB/3Pp2P/6R1/P1P2P2/1q6/3RK3 b - - g7h6 g6h6 c7h7 h6f8
2r3k1/3q3p/p4Qp1/1p1b4/8/P1B4P/1PP3P1/4R2K w - - e1e7 d7h3 h1g1 h3g2
3R4/2p3pk/2q3rp/1p3Q2/P3r2P/P7/5PP1/3R2K1 w - - d8d2 e4e1 d1e1 c6g2
8/2k5/p1q4p/6p1/1p1B1p2/KPP2N1P/P3r1P1/2Q5 w - - a3b4 c6b5 b4a3 b5a5
8/Qp2q2p/pBk3p1/1r5n/2N1p3/b2n2P1/1P3P1P/1K1R3R w - - c4a3 b5b2 b1a1 e7a3
5r1k/8/p3pqp1/1p5p/4Qn2/5N2/PPB3PP/5RK1 w - - f3e5 f4h3 g1h1 f6f1
2r5/1bp4k/3p2Rp/3Pp2P/1q2Pr2/1P3P2/P7/1K4Q1 b - - f4f7 g6h6 h7h6 g1g6
r4rk1/1Q1ppp2/p5pp/qp6/6PP/2b1BP2/P1P5/2KR1B1R w - - b7d5 a5a3 c1b1 a3b2
2r2Nk1/1b3p1p/3Pp1p1/p7/3q4/P2n4/1P3PPP/RQR3K1 w - - c1c8 d4f2 g1h1 f2g2
4r1k1/ppp2ppp/1bp5/1q6/1N2r3/2P2Q2/PP1P1PPP/R1B2RK1 w - - a2a4 b5f1 g1f1 e4e1
8/6k1/4Q3/pp1p4/3q2P1/1P3r1P/8/4R1K1 w - - g1g2 d4f2 g2h1 f3h3
8/1p2b2k/p2pP2p/P1pB1p2/5q2/1PPQ4/1r3P1P/3R2K1 w - - d5b7 f4f2 g1h1 f2h2
2rq1rk1/pQ3ppp/8/8/3n4/1B6/P4PPb/R1B2RK1 w - - g1h2 d8h4 h2g1 d4e2
1rb1k2r/p3ppb1/2pp2p1/q6p/4n2P/1PN1BP2/P1PQ2P1/2KR1B1R w k - c3e4 a5a3 c1b1 a3b2
2k5/pP1q1p2/1n4p1/2p3P1/4QP2/1PN4r/1KP5/8 b - - d7b7 e4e8 c8c7 c3b5
2r2rk1/pp1bpp1p/3p2p1/q4P2/1n2P1QP/1PN5/PBP3P1/1K1R1B1R w - - c3d5 a5a2 b1c1 c8c2
r4r1k/ppp3pp/8/2bB4/3p4/3Q4/PPPBbqPP/RN2R2K w - - d3g3 f2f1 e1f1 f8f1
8/4R1pk/p4P1p/8/3P2p1/5bB1/rp4rP/4RK2 b - - g2g3 e7g7 h7h8 e1e8
3r3b/p6p/1p3p1P/5n1k/6R1/2r1BPP1/P5K1/4R3 b - - c3e3 e1h1 f5h4 h1h4
Qn3rk1/4pp2/3p2p1/p1P3Nn/qp3B1P/2b2P2/P1P1P3/2KR1B1R w - - a8d5 a4a3 c1b1 a3b2
5R2/8/8/5p2/8/6kP/r7/7K w - - f8f5 a2a1 f5f1 a1f1
8/2R3kp/3Q2p1/p2p4/4qP2/4P2P/r5P1/6K1 b - - g7h6 d6f8 h6h5 c7h7
6k1/1r4p1/b6p/3pPQ2/3P1N2/1q3P2/6PP/3R2K1 w - - d1c1 b3e3 g1h1 e3c1
k6r/p7/1p6/6R1/8/5Rp1/PP4P1/3r2K1 w - - f3f1 h8h1 g1h1 d1f1
2r2rk1/p2b1ppp/2p1p3/3pN3/P2Nn1Pq/2P1PP2/1P5P/R2QK2R w KQ - e1e2 h4f2 e2d3 e4c5
6k1/3Q1p1p/1p4p1/p1q1b3/4P3/1B5P/6K1/8 b - - c5d6 d7f7 g8h8 f7g8
6k1/5ppp/Q7/3qP3/3Pp3/4P2P/b3BKPB/2r5 b - - a2c4 a6c8 d5d8 c8d8
1k3rqr/1bp5/1pn2p2/8/3PQ3/2B3Pp/RP1N3P/R5K1 b - - c6b4 a2a8 b7a8 e4a8
4rrk1/2q4p/3bp1N1/pp3p2/2pPnP1Q/2P1B2R/PP4PP/R5K1 b - - h7g6 h4h8 g8f7 h3h7
3Q4/8/p5k1/1p2P3/1P3K2/b5P1/P2B4/5q2 w - - f4g4 f1f5 g4h4 f5h5
3r2k1/pb2R3/1p1B3p/2pq2p1/8/2P3P1/P1Q3PP/6K1 b - - d8d6 c2h7 g8f8 h7g7
3r1r1k/2p3pp/ppb3q1/5pn1/2PP4/P3PN2/1B2QPPP/R4RK1 w - - f3e5 g5h3 g1h1 c6g2
6k1/p4ppp/8/8/2b4q/B4P2/PPPQr1PP/R5K1 w - - d2b4 h4f2 g1h1 f2g2
r2q2kr/pp4p1/2n1P1p1/2bpP3/2p5/2P5/PP1NQ1PP/R1B2RK1 w - - g1h1 h8h2 h1h2 d8h4
3rr1k1/pB3ppp/5n2/8/2P5/1P4Q1/P4PPP/q1B2RK1 w - - c1h6 a1f1 g1f1 d8d1
r5k1/2q3pp/4p3/1p6/1P2bP2/P1B3QP/6PK/3R4 b - - a8a3 d1d8 c7d8 g3g7
1rb1rbk1/5pp1/p6p/4q3/PpR1N3/3Qn2P/1P2N1P1/1B3RK1 b - - e3c4 e4f6 g7f6 d3h7
2r1kb1r/5ppp/p1n1b3/1ppNN1B1/2p1P3/8/PP2BPPP/R2R2K1 b k - c6e5 d5c7 c8c7 d1d8
r2qk2r/1ppbpp1p/p2b2p1/3N4/8/7P/PPP2PP1/R1B1QRK1 b kq - c7c6 d5f6 e8f8 c1h6
6k1/3RK1Pp/4p1r1/1p1b1p2/1P1B4/8/8/8 b - - h7h5 d7d8 g8h7 d8h8
5rk1/1p2Q1pp/1p1p1r2/pP5q/P1P5/2P1N1P1/3R1PK1/3R4 w - - d2d6 f6f2 g2g1 h5h2
r2qkbnr/1p4pp/p2p1p2/2p1N3/2B1P1b1/P1N1B3/1P3PPP/R2QR1K1 b kq - g4d1 c4f7 e8e7 c3d5
1r1b1rk1/5p2/pq1P2bB/4P3/Q7/1nN1p2N/2P5/1K1R2R1 w - - b1a2 b3c1 d1c1 b6b2
8/2p1R3/1b1p3R/3r1kp1/7p/1p3P1K/6P1/8 b - - f5f4 h6f6 d5f5 e7e4
2r3k1/Q5pp/4p3/7q/7r/4B3/P3nPPP/4RR1K w - - h2h3 h4h3 g2h3 h5h3
1kb3rr/p7/P2qpp2/P2n4/3PB2p/5N2/1Q4PP/2R3K1 b - - b8a8 c1c8 g8c8 b2b7
3rr1k1/pQ3p1p/6p1/5b2/2B5/q2p4/P5PP/2RR3K b - - f5e4 b7f7 g8h8 f7f6
8/1pp3p1/p4k2/P6K/1PPr3P/8/8/2R5 w - - b4b5 g7g6 h5h6 d4h4
r1bk2nr/pp1nb1Np/8/1Bpp4/6Q1/1PN1P1P1/P1PPK2P/2q4R b - - c1h1 g7e6 d8e8 g4h5
4R1k1/5pp1/7p/1rbQ4/2p2PK1/1q4P1/8/8 b - - g8h7 d5f5 g7g6 f5f7
r4r1k/2p1NpRp/p2pb3/1p5Q/q7/7P/1PP5/1K6 b - - h8g7 h5g5 g7h8 g5f6
7k/4n1pp/p6q/2PQ4/4p3/P3P2P/1r3rB1/R5RK w - - d5e4 h6h3 g2h3 f2h2
6r1/4bp1k/1p1pq2p/pPp1p1r1/P1P1P3/2PQ2PP/3R3K/5NR1 w - - d2g2 e6h3 h2h3 g5h5
8/1Q2pk2/N4np1/2pp4/Rp6/8/PPP2qPP/1KR1r3 w - - a6c5 e1c1 b1c1 f2e1
4r1k1/4qp2/7p/2pR4/Q5pN/2P1P1P1/1P3rP1/6K1 w - - g1f2 e7e3 f2f1 e3e1
r3rk2/ppNq1pb1/3p2Q1/8/2B1P3/3P1R2/PP4PP/n5K1 b - - d7c7 f3f7 c7f7 g6f7
r2r4/pp3pk1/3p2p1/4pN2/3nP1Q1/8/PP2q3/K6R b - - g7f6 g4h4 g6g5 h4h6
6k1/pp2np1p/6pB/4Q3/4P1b1/5q2/PP2N2P/R1Kr4 w - - c1d1 f3e2 d1c1 e2d1
r2q1k1r/1bpnp1b1/pp1p1nQ1/6Np/2PP1B1P/2N1P3/PP3PP1/R3K2R b KQ - d8e8 g5e6 f8g8 g6g7
3rrk2/1b3p2/2pqpb2/1p3B2/1P1P4/p1P1QP2/P2N3P/1K2R1R1 b - - e6f5 e3h6 f6g7 h6g7
1k1r2nr/pp2b3/6n1/8/2Q1N3/4q3/PP4PP/2RR3K b - - e3f4 d1d8 e7d8 c4c8
4r1rk/5p1p/p3p1n1/1p5Q/3P3P/2P1R1P1/PP3q1K/4RN2 w - - h2h3 g6f4 g3f4 f2g2
6k1/6r1/5R1Q/1p6/8/3q2B1/6PP/1q2R2K w - - f6e6 d3f1 e1f1 b1f1
5r2/2r1k1p1/p4pP1/1p1R4/n1q1P3/1N6/PPP2Q2/1K1R4 w - - f2f5 c4c2 b1a1 c2b2
5R2/7p/6pk/4b3/6K1/1B2r1P1/P7/8 w - - f8e8 e3g3 g4h4 g6g5
7k/1R3p2/4p3/3pPnKp/3P4/2Q1B1Pq/5P2/r7 w - - c3a1 h3g4 g5f6 g4g6
8/8/6Rk/p4B2/b4P1P/6P1/5PK1/1q1r4 b - - h6h5 g3g4 h5h4 g6h6
8/8/8/p1R5/6P1/1P3k2/r6P/6K1 w - - g4g5 a2a1 c5c1 a1c1
5rbk/p5b1/1p3NQp/4p3/2PnP3/3P4/PP4PP/5RK1 w - - f6g8 d4e2 g1h1 f8f1
r4rkR/1pq3p1/2pbp1p1/p3P1N1/8/2P1PQ2/PP4P1/2K5 b - - g8h8 f3h3 h8g8 h3h7
8/1p1r4/3Brpnp/2P1p3/1R2k1N1/P5P1/7P/2K5 b - - e4d5 g4e3 d5c6 b4b6
r2q1bk1/4R3/3p4/p2Np2p/P3PpbB/5Q2/1P4PP/3R2K1 b - - g4f3 d5f6 g8h8 e7h7
r1b1k2r/1pqpbppp/p3p3/2p5/P1BnP1n1/2NP1N2/1PPB1PPP/R2Q1RK1 w kq - h2h3 d4f3 g2f3 c7h2
5rk1/R4pp1/1p1Nq2p/2p5/5RK1/3P1Q1P/1P4P1/7r w - - d6f5 e6g6 g4h4 g6g5
6k1/6r1/7R/1pb2B2/8/5Q2/6P1/4q2K w - - h1h2 e1g1 h2h3 g1h1
7k/6p1/p6p/1rP5/K3Q3/P1R2P1P/q7/8 w - - c3d3 a2c2 d3b3 c2b3
rn2k2r/p1pp1pp1/1p3q2/3P3p/P1b1p1nN/2b1P1P1/3NQP1P/1RB1KB1R w Kkq - e2c4 f6f2 e1d1 g4e3
5R2/6pk/3p1p2/4bP1p/6P1/5R1P/rr3PK1/8 b - - h7h6 f8h8 h6g5 h8h5
5r1k/1bp5/1pn3Q1/p4p2/P2r4/5R2/2P3PP/q4B1K b - - d4g4 f3h3 g4h4 h3h4
R7/6bk/3N2pp/4rp2/3n4/P3p1PP/BP6/4K3 b - - h6h5 a2g8 h7h6 d6f7
8/8/6p1/7p/P3P3/KP3QP1/N1kr3q/8 b - - h2e2 f3c3 c2b1 c3c1
3r1rk1/pp2b1pR/3p1pQ1/2p2P2/8/4q3/PP4PP/3R3K b - - e3g5 h7g7 g8h8 g7h7
k5r1/p1Q2p2/1p6/4PK2/3P1P2/P1R2P2/1P6/1q6 w - - f5f6 b1g6 f6e7 g6e6
3r1n1r/p7/3pB3/1k4Rp/1N1pP3/8/PPP3PP/6K1 b - - b5b4 a2a3 b4a4 e6b3
3r2k1/p2rpp1p/2n2qp1/3B4/4Q3/P3P2P/4KPP1/R1R5 w - - d5c6 d7d2 e2f1 f6f2
8/p2prp2/1p5k/4r1p1/3b2P1/2qB3Q/P1P3P1/3R1K2 b - - h6g7 h3h7 g7f6 h7h6
3r4/2k4R/6p1/1BB1pp2/8/2p1P1P1/1bb1KP1P/8 b - - c7b8 c5a7 b8c8 b5a6
6k1/6pp/2q1p3/8/PQ1R1P2/1P1p1K2/2r3PP/8 w - - f3e3 c2e2 e3d3 c6c2
2r1k1r1/pp2qp2/4p3/3pn1PB/3N3P/bP2P3/P1P1QP2/2KR3R w - - c1d2 e7b4 c2c3 b4c3
6rk/pp6/3p3p/PP1Pp2r/5p2/6qP/2Q3P1/2BR2RK w - - d1d3 h5h3 g2h3 g3g1
4r3/pp5p/2p5/3b1R1k/5R1P/6P1/P2r4/6K1 b - - h5g6 f5g5 g6h6 f4f6
5r1k/pR6/2p2qp1/4p2p/4P3/7Q/PPP2r1P/6RK w - - h3d7 f6f3 g1g2 f3g2
8/1p2k3/p4p2/6p1/1Pr5/P2RP1PK/2r4P/5R2 w - - f1d1 g5g4 h3h4 c2h2
6k1/p4r1p/1p2Q1p1/2p5/4B2P/P1PP2P1/1q3r2/2R1R2K w - - e4d5 f2h2 h1g1 b2f2
8/1p2r3/pR6/6p1/P4pkp/1R3n2/1P3P1P/5K2 w - - b6b7 e7e1 f1g2 h4h3
4k3/2R5/5P2/4p1B1/8/b7/r1p2PK1/8 b - - e5e4 f6f7 e8f8 g5h6
2r3rk/pp2bppp/4pN2/3pP3/3P2Q1/P1P4R/1q4PP/3R3K b - - e7f6 h3h7 h8h7 g4h5
6k1/p3Q1pp/1p4q1/n1pP1pN1/2b5/P1P4P/6P1/2B3K1 b - - h7h6 e7d8 g6e8 d8e8
r1r3k1/8/4Qn1p/1qPp4/pp1PpN2/4P3/PP1B4/1K6 b - - g8h7 e6f7 h7h8 f4g6
1b5k/p3r3/5p2/6pq/4Q1n1/4R1P1/PP3P1P/R5K1 w - - e4e7 h5h2 g1f1 h2f2
3Q4/pp6/r2pp3/1k1p1p2/3P4/2P5/KPq4P/1N3R2 w - - b1a3 a6a3 a2a3 c2a4
5rk1/p5pp/1ppN4/3b4/1P6/P3R1QP/1q3PP1/6K1 w - - g3e5 b2f2 g1h2 f2g2
6r1/3k4/P2b1R2/2pPp1K1/1pB3P1/1P3r2/4R2P/8 w - - f6g6 d6e7 g5h6 f3h3
2rq2k1/7p/p1r2p2/1p1pB3/5Q1P/2PB2Pb/P4R2/R5K1 b - - f6e5 f4f7 g8h8 f7h7
r4rk1/1p3pR1/2p5/p2p4/1P6/P7/2Bq2PP/B5K1 b - - g8h8 g7h7 h8g8 h7h8
5r2/p5kp/bp1r1pn1/4n3/8/2P4B/PP1N1RPP/R1B3K1 w - - d2b3 d6d1 f2f1 d1f1
2r3k1/pQ3ppp/3p4/2rP4/4Nq2/R1p5/P4PPP/2R3K1 w - - a3c3 f4c1 c3c1 c5c1
4r1k1/q6p/p3p1pB/1pPp4/1n6/5Q2/PP4PP/5R1K b - - b4c6 f3f8 e8f8 f1f8
6r1/p1p1q1k1/1p3pp1/5P2/1P2R1Q1/P7/3r3P/2R3K1 b - - e7d6 g4g6 g7h8 e4h4
r1q2rk1/2p2pp1/p1bb3p/1p2n3/3Q1P2/1BN4P/PPP3P1/3R1RBK w - - f4e5 c8h3 g1h2 h3g2
3r4/p1r3kp/2q1B1pb/1p6/8/6QP/PPP2PP1/R5K1 b - - c7e7 g3e5 g7f8 e5h8
6nr/5k1p/p2b2p1/1p1p4/5P1q/1P2Q3/PPrN3P/R1B2RK1 w - - d2f3 h4g4 g1h1 g4g2
8/1p4k1/2p1p3/Q7/2PPp1P1/3nb3/PP2BrK1/R7 w - - g2g3 e3f4 g3h4 f2h2
2k2Q2/pp6/1r4P1/3RP3/b1r2P2/8/PqPK4/8 b - - c8c7 f8d8 c7c6 d8d6
1r5k/4N2P/p2p1pp1/3P4/3nPP2/1P6/2p1K3/q1Q4R w - - e2d3 b8b3 d3c4 a1c3
r3k2r/b1pb1p2/5q1p/3Pp1p1/7n/2PQ1N2/PP1N1P1B/R3R1K1 w kq - f3e5 f6f2 g1h1 f2g2
2kr4/3nn1Bb/2p1pp1p/1p1pP3/5P1P/bPqP4/P2NQ1B1/1K1R2NR w - - d2f3 h7d3 d1d3 c3c1`.split('\n'),
  sacrifice: `2r2rk1/pp1q1ppp/2n1p3/3P1bN1/2B5/2P5/P2Q1PPP/3RR1K1 b - - c6e7 d5e6 d7d2 e6f7 g8h8 d1d2
2kr3r/2q2pb1/6p1/4p1Pp/P3P2P/1Q2pP2/1P3N2/R2K3R w - - f2d3 d8d3 b3d3 h8d8 d1e2 d8d3
8/b6p/p5k1/1pp1pn2/2p1N3/7P/4r1P1/2BR1R1K w - - f1e1 e2e4 e1e4 f5g3 h1h2 g3e4
2kn1R2/pppq2r1/8/3p1Q1b/3P4/2P5/PP4N1/5NK1 b - - h5g4 f8d8 c8d8 f5f8 d7e8 f8g7
3qk2r/3nbppp/p3p3/1p1r4/3BNP2/8/PPP3PP/R2Q1RK1 w k - e4c3 d5d4 d1d4 e7c5 d4c5 d7c5
r5k1/p2qppbp/1p1p1np1/2p5/2Pn4/P1NP2PP/1P2PP2/1RBQ1RK1 w - - e2e3 d7h3 e3d4 f6g4 d1g4 h3g4
8/8/1P1N4/2n4p/6k1/6P1/2K5/8 b - - g4g3 d6e4 c5e4 b6b7
2b5/p3Q1pk/1p5p/4n3/4N1P1/1P3P1K/Pq5P/5B2 b - - e5f3 e4f6 b2f6 f1d3 f6g6 d3g6
r1b2r2/2p1q2k/7p/n1N1p1p1/4Pn2/pBP1QN1P/P2R2P1/3R2K1 b - - a5b3 d2d7 c8d7 d1d7 e7d7 c5d7
8/p1p2rk1/1p3p1p/n2Q1R2/3Bp1P1/2P3KP/P7/2q5 b - - e4e3 d4f6 f7f6 d5d7
r1bqr1k1/pp3pn1/3b4/2pnNPp1/3P2P1/3BPQ2/PP5B/R4RK1 w - - f3d5 d6e5 d5d8 e5h2 g1h2 e8d8
3r1rk1/8/B4p2/R5p1/1p6/8/b4PP1/5RK1 b - - d8d2 a5a2 d2a2 a6c4 g8g7 c4a2
r2q1rk1/pp3pb1/4n1Np/8/1PQ5/2P3P1/1B1P1P1P/RN4K1 b - - a8c8 c4c8 d8c8 g6e7 g8h7 e7c8
2r1r1k1/p2q1pbp/1p4p1/2pP4/b1P5/4BP2/P2QN1PP/2R2RK1 w - - e2g3 e8e3 d2e3 g7d4
6k1/pp1q1pbp/2n3p1/6N1/2pPr3/2P5/PP1Q2PP/R5K1 b - - g7h6 g5e4 h6d2 e4f6 g8f8 f6d7
5r1k/p1p3b1/1p5p/3P2p1/5qP1/3Q1p1P/PPP2B2/4R1K1 b - - g7e5 e1e5 f4e5 f2d4
2r3k1/p5pp/1pP2p2/2bnpN2/8/P3P2P/1B3PP1/2R3K1 b - - g8f7 c1c5 b6c5 f5d6 f7e6 d6c8
1kr5/1p2b2p/pn2p3/q2pN3/P2P3p/1QN4P/1P3PP1/2R3K1 b - - e7d6 b3b6 a5b6 e5d7 b8a7 d7b6
2r2r1k/1b2q1pp/p2pnn2/1p6/2P2P2/P1N3NQ/BPP3PP/2R2RK1 w - - c4b5 e6f4 f1f4 e7e3 f4f2 e3c1
2kr3r/ppq2pp1/2p2np1/4b1B1/P7/2P2QN1/1P3PPP/R3R1K1 b - - c8b8 e1e5 c7e5 g5f4
2r5/2qkbp2/p2p2p1/8/1p3Nb1/8/PPPQ4/1K2R2R b - - g4f5 e1e7 d7e7 f4d5 e7d7 d5c7
8/p4pbk/1p5p/3pP3/3P4/3rN1R1/P3K2P/8 b - - d3d4 g3g7 h7g7 e3f5 g7g6 f5d4
2r2N2/ppq2b2/2n2k1n/2pB3p/Q2pP3/7P/PP4P1/5RK1 b - - f6g7 f1f7 h6f7 f8e6 g7f6 e6c7
r5k1/p1q3bp/1pp2n2/4pQ2/N1P4P/1P4P1/PB3P1K/3R4 w - - b2e5 c7e5 f5e5 f6g4
2r2qk1/pp4bp/3p2p1/6P1/3p1r2/PQP4R/1P1N1PP1/2KR4 b - - g8h8 h3h7 h8h7 d1h1
6k1/3q1p2/2r4p/4b1pN/8/Pp5P/1P2Q1P1/5R1K b - - c6e6 e2e5 e6e5 h5f6 g8g7 f6d7
4r2r/ppp1b1pp/3qk3/4n3/2Q5/2P5/P1P2PPP/R1B1R1K1 b - - d6d5 e1e5 e6e5 c1f4 e5f6 c4d5
2k3r1/1p2n3/2n2p2/pN1p3p/P2P2qP/B1PQ2P1/7p/4R2K b - - e7f5 d3f5 g4f5 b5d6 c8d8 d6f5
8/5k2/4r3/1pB2qp1/3Pb2p/4Q2P/6P1/3R2K1 w - - d1f1 f5f1 g1f1 e4g2
7r/2p2k2/2q2p1p/4b3/7r/1Q6/PPP2PP1/3RR1K1 b - - f7g7 e1e5 f6e5 b3g3 g7h7 g3h4
3rr3/pQ5k/1p1q2pp/2p1pp1N/2Pb4/6R1/PP3PPP/4R2K b - - d8d7 b7d7 d6d7 h5f6 h7g7 f6d7
r3k2r/p1p2p2/2p5/2p1pq2/4N1np/3P4/PPP2PP1/R2Q1RK1 b kq - f5f4 d1g4 f4g4 e4f6 e8e7 f6g4
4rk2/ppp4p/6p1/3n4/8/P2P4/2PKBPPP/7R w - - h1b1 e8e2 d2e2 d5c3 e2e3 c3b1
8/R4pp1/6kp/4P3/2KB1P2/6P1/7P/3rb3 w - - g3g4 d1d4 c4d4 e1f2 d4d5 f2a7
r3r3/2p2kb1/pp1p2pp/3Pn3/5R2/1Q2B2q/PPP2P1P/2K3R1 b - - g7f6 f4f6 f7f6 e3g5 h6g5 b3h3
r2qk2r/pp1n1pp1/2pbp1p1/8/2PP4/4PN2/PPQ2PPP/R1B2RK1 w kq - c4c5 d6h2 f3h2 d8h4 f2f3 h4h2
3R4/8/p3pp2/4k2p/3p3q/PR6/KP6/8 b - - e5e4 d8d4 e4d4 b3b4 d4c5 b4h4
r7/3q3k/3p1Qnp/2pNp1p1/4P3/p2P3P/2P3P1/5RK1 b - - a8f8 f6f8 g6f8 d5f6 h7g6 f6d7
8/pp3p1k/4r1pp/2p5/6q1/2NQ1NPn/PPP2PKP/R7 w - - c3e2 e6e2 d3e2 h3f4
6k1/5p2/1r1N2p1/pp4P1/2pR1P2/P1P3n1/1P6/2K5 w - - c1d2 b6d6 d4d6 g3e4 d2e3 e4d6
7k/pp4p1/2nq3p/6N1/4Q1KP/1PP2P2/1r6/6R1 b - - c6e5 e4e5 d6e5 g5f7 h8g8 f7e5
2r2rk1/pp3ppp/3p2n1/1B1Q4/8/5PNP/PP3q2/R5RK w - - g1g2 f2g2 h1g2 g6f4 g2g1 f4d5
6k1/p1p3pp/3br3/2p1q3/4p3/1NP1BrP1/PP2Q2P/R3R1K1 w - - e1f1 f3g3 h2g3 e5g3 e2g2 g3e3
rbb1r1k1/1p3pp1/p1p4p/2P5/1PB2Pn1/P1B2RP1/4N2P/3R2K1 b - - g4e3 f3e3 e8e3 d1d8
3r3r/3pRpk1/p2P1qp1/np1Q4/2p4p/P1P2P2/1P3P1P/1B2R1K1 b - - h4h3 e7f7 f6f7 e1e7 f7e7 d6e7
8/p5Bk/4p3/8/4N1q1/3RK3/5PP1/8 b - - g4g7 d3d7 g7d7 e4f6 h7g6 f6d7
r3k2r/ppb2pp1/6b1/2P1BqN1/1P1p4/P6P/2PQ1P2/2KRR3 b kq - c7e5 e1e5 f5e5 d1e1
r5k1/p1pq1pp1/2pb3p/7b/6n1/1PNB3P/PBPQ1PP1/4R1K1 b - - g4e5 e1e5 d6e5 d3h7 g8h7 d2d7
8/1p1kn1pp/2p2p2/p2r4/P5PN/1P2R2P/5PK1/8 b - - d5d4 e3e7 d7e7 h4f5 e7e6 f5d4
r3r1k1/pp3pp1/7p/2pN4/3pP1b1/PB1P1q2/1PPQ1P2/R3K1R1 w Q - d5c7 e8e4 d3e4 f3e4 d2e3 d4e3
r3k2r/1b1p1ppp/p1nQ1n2/qp1Np1B1/4P3/8/PPP2PPP/R3KB1R w KQkq - g5d2 a5d2 e1d2 f6e4 d2e1 e4d6
2r5/p4rpk/1p1P1p1p/8/6R1/3Q3P/qB3PP1/6K1 b - - f6f5 g4g7 f7g7 d3f5
6k1/pp2rppp/8/8/3PBn2/2P2P2/P5PP/2R3K1 w - - g1f2 e7e4 f3e4 f4d3 f2e3 d3c1
3r4/p3R2p/1np3pk/8/4N3/1BP4q/PP3P1P/R5K1 b - - b6d5 e7h7 h6h7 e4g5 h7h6 g5h3
4n1k1/2p3pp/1pNp1q2/3P1b2/PPP2Q2/7P/5PPK/8 b - - g7g5 f4f5 f6f5 c6e7 g8g7 e7f5
r1b2r2/p1p2pkp/1p1qp1p1/7n/3P3R/1BP2N2/PP1Q1KPP/4R3 b - - c8b7 h4h5 g6h5 d2g5 g7h8 g5f6
5rk1/5rbp/8/1q1pp1P1/6P1/1PP1P3/P1QB1P2/RN2K2R w KQ - h1f1 b5f1 e1f1 f7f2 f1g1 f2f1
rn5r/p2kq2p/2p1bp2/2pp3Q/8/8/PPPB1PPP/R3R1K1 b - - b8a6 e1e6 e7e6 a1e1
Rn3r2/2q2pk1/4pN1p/1Q4p1/8/6P1/1P3PKP/8 w - - f6e8 f8e8 b5e8 c7b7 f2f3 b7a8
8/1p5k/8/P3q1p1/3pb3/6PN/1P5K/4Q3 b - - d4d3 e1e4 e5e4 h3g5 h7g7 g5e4
5rk1/p1p2p2/1pPr3q/6bp/2R5/3B2RP/P3Q1PK/8 b - - h5h4 g3g5 h6g5 c4g4
6k1/1b3pp1/7p/P3RP2/7P/6P1/1r2BK2/8 w - - e5b5 b2e2 f2e2 b7a6 e2e3 a6b5
6r1/pp2kp2/5R1p/2bpP3/7P/6B1/PP3PP1/2K5 w - - f6h6 g8g3 f2g3 c5e3 c1d1 e3h6
r4rk1/1b5p/pq4pQ/1p3p2/5RN1/P1P5/1P4PP/3R3K w - - d1d7 b7g2 h1g2 b6c6 g2g1 c6d7
2rq1rk1/pp2ppbp/2bp2p1/3N4/4P3/3B3Q/P1P2PPP/1R3RK1 b - - b7b6 h3c8 d8c8 d5e7 g8h8 e7c8
r1b1k1nr/pp3pp1/2n1p2p/2qpP1NQ/8/3B4/P2N1PPP/R4RK1 b kq - c5e7 g5f7 e7f7 d3g6 f7g6 h5g6
r2q1rk1/pp2ppbp/3p2p1/3N3n/2Q1P3/7P/PP3PPB/3RR1K1 b - - a8c8 c4c8 d8c8 d5e7 g8h8 e7c8
r4r2/1p2R3/1p3pkp/2p3p1/2Pn2q1/P2P2B1/1P3RPK/5Q2 b - - d4f5 f2f5 g4f5 e7g7 g6g7 f1f5
3r4/5kpp/5n2/1q3N2/2p3P1/2Q2P2/1P1p3P/3R2K1 b - - d8d3 c3d3 c4d3 f5d6 f7e6 d6b5
1r5k/6pp/4Np2/3P4/2r2P2/1p5P/1Q4P1/6K1 w - - e6d4 c4d4 b2d4 b3b2
3r3k/p1p3p1/1q5p/8/2P5/5N2/1B2Q1PP/7K b - - b6b3 b2g7 h8g7 e2e7 g7g8 e7d8
2kr1b1r/pppbq1pp/2n5/1B2Pp2/8/2N5/PPP1QPPP/R1B2RK1 b - - e7e5 b5c6 e5e2 c6d7 d8d7 c3e2
8/2k5/3n1p1R/2b1p3/4B1P1/2PK1P2/8/1rB5 w - - d3c2 b1c1 c2c1 c5e3 c1c2 e3h6
r1bq2kb/pp1n3R/4p1p1/1B1p1nN1/3P1P2/2N5/PPPQ2P1/2K5 b - - d7f6 h7h8 g8h8 g5f7 h8g7 f7d8
6k1/p2n1qp1/1p2p2p/3nP3/1P4Q1/P5P1/1B5P/2R3K1 w - - c1f1 f7f1 g1f1 d5e3 f1e2 e3g4
2kr3r/pppn1ppp/8/8/2qPN3/4P3/P5PP/1R1Q1RK1 b - - h8e8 e4d6 c7d6 b1c1
7k/6pp/4b2B/3pP3/prpPp1P1/1q5P/1P1Q1R2/6K1 b - - b4b8 h6g7 h8g7 d2g5 g7h8 g5f6
6k1/ppp2r1p/3p1b1B/3Ppqp1/2P2P2/1P6/P2Q2PP/5RK1 w - - f4g5 f5f1 g1f1 f6g5 f1e2 g5d2
7k/1pq5/p1n5/3Rp1Np/6p1/2P3P1/P1P1PP1P/2K5 b - - c6a7 d5d8 c7d8 g5f7 h8g7 f7d8
r2qk2r/ppp5/3p1p1p/2bPp3/3nP3/5N1P/PP1Q1PP1/R3KB1R w KQkq - b2b4 c5b4 d2b4 d4c2 e1d1 c2b4
r3r1k1/1p1q1p1p/p2p2p1/P1pP4/2P1NPP1/3Q3P/1b6/1R2R1K1 b - - b2d4 d3d4 c5d4 e4f6 g8g7 f6d7
r4rk1/pb1q1pbp/1p4p1/2pN4/2PN1P2/6P1/PP4BP/R2QR1K1 b - - g7d4 d1d4 c5d4 d5f6 g8g7 f6d7
2R2Nk1/5p2/1p3Pbp/1r1p4/5K2/8/6PP/8 b - - b5c5 f8g6 c5c8 g6e7 g8h7 e7c8
1R6/8/4p3/2KpPb2/2pB1P2/k1Pr4/8/8 w - - c5d6 d3d4 c3d4 c4c3
Qnk1r2r/6p1/pB2p3/3pnp2/6pq/2P3NP/1P3PP1/R4RK1 w - - a1a6 e5f3 g2f3 h4h3 a8b8 c8b8
1rr3k1/p5p1/b3pp2/P2p4/1B6/1qP1PP2/3Q2PP/R3K2R w KQ - e1f2 b8b4 c3b4 c8c2
1r1r2k1/1B3p1p/1P1pbqp1/p7/P1PR4/2Q3P1/1B3P1P/6K1 b - - b8b7 d4d6 f6c3 d6d8 g8g7 b2c3
5b2/2r3k1/1qPp3p/p2Qp1p1/1p1pP3/1P1P2PP/P5K1/2R5 b - - c7f7 d5f7 g7f7 c6c7 b6c7 c1c7
8/8/4b1kp/2p1p3/p1PpP2K/P2P1PN1/8/8 w - - g3h5 e6c4 d3c4 d4d3 h5g3 d3d2
8/6p1/1P2b2p/2npk3/2p5/R4P2/7P/6K1 b - - d5d4 a3a5 e5d6 a5c5 d6c5 b6b7
1r4k1/p2q2p1/2pn1pNp/3p1P2/1P1P4/2P5/P1Q4P/4R1K1 b - - d6f5 c2f5 d7f5 g6e7 g8f8 e7f5
3q2k1/1b3pp1/p2p3p/Pp1PnN2/1P2P1P1/7P/4B1K1/2Q5 b - - b7c8 c1c8 d8c8 f5e7 g8f8 e7c8
r3n1k1/pbqn3p/1p2p1p1/2p3N1/2P1P3/2Q3P1/PP3PBP/3R2K1 b - - e8g7 c3g7 g8g7 g5e6 g7f7 e6c7
2brr1k1/5p1p/p1p1q1p1/2R1b1N1/PP1pN3/7P/5PP1/1Q1R2K1 b - - e6d7 c5e5 e8e5 e4f6 g8g7 f6d7
3k4/8/1N1P4/p7/1p1NK3/2p3P1/P2r4/8 w - - e4e3 d2d4 e3d4 c3c2
r3k2r/pp3ppp/2b1pn2/q2p3P/1n1Q1BP1/2N2P2/1KP1P3/3R1BNR w kq - d1a1 a5a1 b2a1 b4c2 a1b2 c2d4
8/4kpp1/7p/P2B4/8/6Pb/5P2/6K1 b - - e7d6 a5a6 d6d5 a6a7
5rk1/4R2p/3Q2p1/2nP1r2/P2q1P2/1P1p2P1/6B1/3R1K2 w - - d6c7 f5f4 g3f4 f8f4 c7f4 d4f4
8/Bp2R1bk/7p/6p1/6K1/7P/Pr6/8 b - - h7g6 e7g7 g6g7 a7d4 g7g6 d4b2
r7/p1p2rkq/1p3pnp/4p2Q/1R4R1/2PP2PP/P1P2P2/6K1 b - - a8g8 g4g6 h7g6 b4g4 g7h7 g4g6
4b3/2k5/1p2p1p1/pP2PpNp/P4P1P/5KP1/8/8 w - - g5h3 e8b5 a4b5 a5a4 h3g1 a4a3
r7/1p2q1k1/p2p2pp/P1pP2N1/2Pn2P1/7P/1P1Q4/5RK1 w - - f1f7 e7f7 g5f7 d4f3 g1f2 f3d2
3Rk3/Qp2r1p1/1Pnqp3/5p2/2RP2p1/6P1/5PP1/1N4K1 b - - d6d8 c4c6 b7c6 b6b7 e7b7 a7b7
8/ppk2ppp/2p5/3n2r1/8/2P2PNP/PP4P1/3R2K1 w - - g3e4 g5g2 g1g2 d5e3 g2f2 e3d1
6k1/5pp1/4p2p/3pN3/3Pn3/q6P/PR2QPPK/2r5 w - - f2f3 c1h1 h2h1 e4g3 h1h2 g3e2
5r1k/1pnnq1p1/2p1b2p/p2pP3/3P1N2/P3P3/1PQ3PP/1R3RK1 b - - e6f5 c2f5 f8f5 f4g6 h8h7 g6e7
8/4k1pp/p1Qn4/8/6P1/1PN4P/P1Pq2K1/8 w - - g2g3 d2c3 c6c3 d6e4 g3f4 e4c3
1qb2bk1/p4p1p/6p1/4P3/5PP1/7P/Pr4B1/2RQ1RK1 w - - d1d8 b2g2 g1g2 c8b7 g2h2 b8d8
r7/pp1q2bk/3p2p1/2pN3p/2Pn1Q2/3P3P/PP4PN/R5K1 b - - g7e5 f4e5 d6e5 d5f6 h7h6 f6d7
1rr5/3q1p1k/2n1p2p/p2p2pN/3Pn1Q1/PB6/2P2PPP/3R1RK1 b - - f7f5 g4e4 f5e4 h5f6 h7g6 f6d7
r4b1r/pppk4/4pp1p/7q/4N3/5N2/PPP2PPP/2KR1B1R b - - d7e7 d1d7 e7d7 e4f6 d7c8 f6h5
5b1k/3q3p/4p1p1/pp2P3/1Pp1QPB1/Pn4P1/5P1P/2R2K2 w - - c1d1 d7d1 g4d1 b3d2 f1e2 d2e4
5b1r/pk1q1ppp/1pp5/4P3/2P1QP2/P2rB3/1P4PP/R4RK1 w - - f4f5 d3e3 e4e3 f8c5 e3c5 b6c5
6k1/5pp1/p2p2r1/1p1P3q/8/1P1Q1PPr/P4R1P/3R2K1 w - - f3f4 g6g3 h2g3 h3h1
8/5k1p/6p1/R4pP1/P2B3P/8/K1rn4/8 w - - d4b2 c2b2 a2b2 d2c4 b2c3 c4a5
r5k1/pbp3pp/3p1r1q/2p2p2/2P1p3/4P1P1/P4P1P/1R1QRBK1 b - - a8b8 b1b7 b8b7 d1d5 f6f7 d5b7
2rr2k1/p2n1ppp/1p2p1q1/2p5/P2Pb3/B1P1QN2/4BP1P/R1R2K2 w - - e3g5 e4f3 g5g6 f3e2
r2q1rk1/3nppbp/3p1np1/1P1N4/P3PP2/4B3/1PQ3PP/R4RK1 b - - a8c8 c2c8 d8c8 d5e7 g8h8 e7c8
6k1/5r1n/2p1qbpQ/1pP1p2p/1P1pP2P/3P1NP1/6K1/2B2R2 b - - f6g7 h6h7 g8h7 f3g5 h7g8 g5e6
6k1/pp3ppp/8/1PP5/4N3/b4PP1/7K/8 b - - f7f5 c5c6 b7c6 b5c6 f5e4 c6c7
2kr3r/pp3ppp/2p5/4P3/3N4/P1n2P2/R4PBP/5RK1 w - - a2d2 d8d4 d2d4 c3e2 g1h1 e2d4
4r2k/3p1p1p/1p6/p7/3p4/1QPB1q2/PPK4P/R7 w - - a1f1 e8e2 d3e2 f3e2 c2c1 e2f1
r4b1r/1k1nqp2/2p3p1/1p1RP2p/N4P2/RQ6/PPP2P1P/2K5 b - - f8h6 d5d7 e7d7 a4c5 b7c7 c5d7
rq3rk1/6pp/p3p3/1pN2nB1/8/2P2P2/PP2QP1b/R2R2K1 w - - g1f1 f5g3 f2g3 b8g3 e2e6 g8h8
1k6/pP6/3pB3/P3p1b1/4P2q/3P2p1/2P1Q3/6K1 w - - a5a6 g5e3 e2e3 h4h2 g1f1 g3g2
8/6kp/1p4p1/5p2/P3n3/6Q1/5PPP/4rBK1 w - - g3b3 e1f1 g1f1 e4d2 f1e2 d2b3
1r2q1k1/p3r1b1/2p3R1/2Pp4/3P4/4P3/P1Q2P2/2K4R b - - e7e3 g6g7 g8g7 c2h7
8/2p5/1k2R1p1/n6p/1prb1B1P/3R2P1/K7/8 b - - c7c6 d3d4 c4d4 f4e3 b6b5 e3d4
r7/p2q2bk/1p4pp/2p5/P2pNQ2/3P4/1PP3PP/R5K1 b - - a8f8 f4f8 g7f8 e4f6 h7g7 f6d7
6k1/p4p2/1p1q2p1/1P2n2p/P7/1NQ3PP/5P1K/8 w - - b3d4 d6d4 c3d4 e5f3 h2g2 f3d4
1Q6/6bk/3pqnp1/p2p4/5B2/6PP/PP2r1BK/3R4 w - - b8d6 e2g2 h2g2 e6e2 g2g1 e2d1
r2r2k1/1b3pp1/p1q1p2p/1p2R2Q/6R1/P2B4/1PP3PP/7K w - - h5h6 c6g2 g4g2 b7g2 h1g2 g7h6
5r2/4R3/2pp4/p3b1kp/4P3/1P4P1/P1P1KN1P/8 w - - e7a7 f8f2 e2f2 e5d4 f2g2 d4a7
3r3k/pp1q2p1/b1p2pQp/8/8/P1R1PBP1/1P3PPK/8 b - - a6d3 c3d3 d7d3 f3e4 d3e4 g6e4
6k1/1p3p1p/pq4p1/4n3/3N3P/6P1/PPQ2P2/6K1 w - - c2c3 b6d4 c3d4 e5f3 g1f1 f3d4
1k6/1bp5/1p1p4/3Pp3/2P1N3/1P3N1r/P3K2n/5R2 w - - f1h1 h2f3 h1h3 f3g1 e2d1 g1h3
r5rk/ppb2p1p/2pq1p2/7b/1P1P4/P4NPP/3QBP2/3RR1K1 w - - d2h6 g8g3 f2g3 d6g3 g1f1 g3h3
2b3r1/2p2p1k/p3r3/7p/5PN1/1P1P3P/P2R1R1K/8 w - - f4f5 h5g4 f5e6 g4g3 h2g2 g3f2
1k6/1pprbp2/3p4/5Pp1/P3Q1n1/2N5/1PP3Pr/R5K1 w - - c3d5 h2h1 g1h1 g4f2 h1h2 f2e4
4q1k1/2p5/6p1/1p1N1n1p/3b1P2/7Q/1PPB2P1/7K b - - e8c6 h3f5 g6f5 d5e7 g8f7 e7c6
1r2k2r/1pp2p2/p2p4/2bN1qp1/2P1n2P/4PpP1/PPQ2P1K/R1B2R2 b k - f5g4 c2e4 g4e4 d5f6 e8e7 f6e4
r1b1r2k/1p1q2p1/pbn2nQ1/6N1/3p4/1P1B3P/PBP2PP1/R3R1K1 b - - c6e5 e1e5 e8e5 g5f7
6kr/p4p2/2Q1r1p1/3p3n/8/1PP2P2/5K2/7R w - - c6d5 e6e2 f2e2 h5f4 e2d2 f4d5
4r1k1/2p2p2/1pn1r2p/p2Qp1pq/P5N1/2PP1PR1/1P3P1P/6RK b - - c6e7 d5e6 f7e6 g4f6 g8f7 f6h5
2k5/pp4pp/2p5/5nP1/4rP2/8/PPP1N3/2K4R w - - c1d2 e4e2 d2e2 f5g3 e2f3 g3h1
r4rk1/2p2pp1/2n1bq1p/2pNp3/1pP1P3/5N2/PP3PPP/R2Q1RK1 b - - f6g6 f3e5 c6e5 d5e7 g8h7 e7g6
2r5/p3k2p/1p2b3/2p5/4R3/P3KB2/2P3PP/8 b - - e7f6 e4e6 f6e6 f3g4
1r3q2/5k1p/p3Rbp1/3p1p2/P2p1P2/1P1P4/2PBQ2P/7K b - - b8b7 e6f6 f7f6 e2e5 f6f7 e5d5
r1b2k2/4Rppp/p1Np1n2/2pP3q/1p6/1P2QN1P/P4PP1/6K1 b - - c8d7 e7d7 f6d7 e3e7
r2b4/6R1/2p2p2/p1P2k2/NnBr4/1P4P1/1R3KP1/8 w - - a4c3 d4c4 b3c4 b4d3 f2e3 d3b2
r1b2r1k/pp3pp1/4p2p/4q3/2pnB1Q1/3P3R/PPP2PPP/R1B3K1 w - - c1f4 e5f4 g4f4 d4e2 g1f1 e2f4
2r5/2P2R2/r2K4/6R1/5p2/3k4/8/8 w - - d6d7 c8c7 d7c7 a6a7 c7d6 a7f7
2kr3r/ppp2ppp/8/8/6b1/q1PB2B1/P1PK1QPP/R6R w - - f2f4 d8d3 d2d3 h8d8
3r2k1/pp4pp/8/3pP3/3Pnq2/1Q6/PB4PP/R5K1 w - - a1f1 f4f1 g1f1 e4d2 f1e2 d2b3
8/5p2/3rp3/1PN1nk2/8/8/1KP1R3/8 b - - d6b6 e2e5 f5e5 c5d7
r4rk1/ppp3q1/3p3p/3P2p1/4Pn2/8/PP2NPPP/1R1Q1RK1 w - - e2d4 g7d4 d1d4 f4e2 g1h1 e2d4
3rr1k1/1pp2pp1/5q1p/2Q5/1pPp4/3P2Pb/PP2BP2/R3R1K1 w - - c5b4 e8e2 e1e2 f6f3
2r2r2/1p2p1kp/p2pbpp1/q7/P1PQPP2/1PN3nP/4B1P1/R4RK1 w - - f1f3 a5c3 d4c3 g3e2 g1f1 e2c3
r5k1/ppp1r2p/6p1/2pP3q/2P1BPb1/3Q2P1/PR2N2P/3R3K w - - d1e1 e7e4 d3e4 g4f3 e4f3 h5f3
6k1/5p2/6p1/p4r1p/P6P/4B1P1/1b2rP2/1R3RK1 b - - g8g7 b1b2 e2b2 e3d4 f7f6 d4b2
4rrk1/1pp3p1/1p4qp/3pp3/3n2N1/P2P3P/1PPQ1PP1/R3R1K1 w - - g4e5 e8e5 e1e5 d4f3
3r2k1/pp1r1pp1/4b1qp/8/3pR3/P2Q1R1P/1P2NPP1/6K1 b - - e6f5 f3f5 g6f5 e4e8 d8e8 d3f5
2bq3r/6k1/p3p1n1/1p1pP3/1P1P2P1/3QBN2/5PK1/7R w - - e3g5 d8g5 f3g5 g6f4 g2g3 f4d3
5bk1/1p3p1p/1p3Pp1/6P1/3Q1n2/1P1P3P/1P6/2rN1K2 w - - f1e1 f8b4 d4b4 f4d3 e1e2 d3b4
6k1/p3q3/2p5/1p2p3/4PnPr/P3Q1K1/1PP5/7R w - - h1h4 e7h4 g3h4 f4g2 h4g5 g2e3
rn3rk1/pp3p2/2p2p1p/2b5/2p5/2N2BqP/PPQ2P2/3RR2K b - - c5f2 e1g1 f2g1 d1g1
8/3n4/4B3/5pP1/1p5p/p5kP/P1K5/8 b - - d7f8 e6f5 g3f4 g5g6 f4f5 g6g7
2rkr3/p4p2/7p/3pP1p1/1P1P1n2/P1N5/5PPP/R2R2K1 w - - a1c1 c8c3 c1c3 f4e2 g1f1 e2c3
2r3k1/pp3r2/4N1pQ/3Pp3/4qp2/P6P/1P3PP1/3R2K1 b - - f7h7 h6h7 g8h7 e6g5 h7g7 g5e4
2kr3r/ppp1b2p/4p3/3q1bp1/P1BPp3/1QP1P3/1P4PP/R1B2RK1 b - - d5d7 f1f5 e6f5 c4e6
r4r2/pb4kp/1p4pb/2p1q3/2Bp4/P2Q1PN1/1PP3PP/3RR1K1 b - - h6e3 e1e3 d4e3 d3d7 g7h8 d7b7
r2q1bnr/1p3k1p/p1np2p1/2p2bN1/8/3P4/PPP3PP/RNBQ1RK1 b - - f7g7 f1f5 g6f5 g5e6 g7g6 e6d8
3r1rk1/1pN2pp1/p1np3p/2B4q/8/P4P2/bPP1Q1PP/R2R2K1 w - - c5d6 d8d6 d1d6 h5c5 g1h1 c5d6
6k1/2p4p/p6p/1p2Q3/3n4/7P/PP3q2/R6K w - - a1g1 f2g1 h1g1 d4f3 g1h1 f3e5
1rbqk2r/p4p1p/1p2p1p1/2p1bn2/Q3N3/2PP2P1/PP3BBP/R4RK1 b k - d8d7 e4f6 e5f6 g2c6
2r4r/4k2p/p3p3/3pN3/2pPnP2/P4K2/1P3P1P/R1R5 w - - e5c4 c8c4 c1c4 e4d2 f3e2 d2c4
8/3k4/4p3/3pP1NP/8/3K4/5b2/8 b - - f2h4 h5h6 h4g5 h6h7
r7/2q2k1p/pp1Rb1p1/2p1np2/2P1p3/N1P1P1P1/P3BPP1/3Q2K1 b - - f7e7 d6e6 e7e6 d1d5 e6f6 d5a8
r6k/p1p1rp1p/3pbq2/2p5/4P3/6Q1/PPP2PP1/1K1R3R b - - a8g8 h1h7 h8h7 d1h1 f6h6 h1h6
6k1/pp3pp1/2p3p1/P7/3PN3/2P1nP1P/1P3QPK/2q5 w - - e4d2 c1d2 f2d2 e3f1 h2g1 f1d2
4r1k1/1Qp2pp1/p2q1r2/1p5p/3P4/1NP1B1PP/PP3P1K/R7 w - - h3h4 e8e3 b7a8 g8h7 f2e3 f6f2
3r4/pb3pkp/1p4p1/8/5B2/1Bb1PPK1/P4P2/2R5 b - - d8c8 c1c3 c8c3 f4e5 g7f8 e5c3
r1r3k1/1q3pp1/7p/1bQ5/p3P3/3P1N2/P1P2PPP/2KRR3 w - - c5b4 c8c2 c1c2 b5d3 c2d3 b7b4
4r1k1/pp1q2p1/6p1/3P3n/P1P5/3Q1P2/1B3K2/7R w - - d3g6 e8e2 f2e2 h5f4 e2d2 f4g6
r1b2rk1/pp1q1ppp/2p5/4R3/4B3/P1PP1NPn/1P3PKP/R2Q4 w - - e5h5 h3f4 g3f4 d7g4 g2h1 g4h5
2Bn2k1/1p4pp/4p3/P3p3/6P1/7P/5PK1/8 b - - g8f8 c8b7 d8b7 a5a6 b7d8 a6a7
3r4/3q2k1/pp3R2/2p3p1/P2p1nP1/1B1P2Q1/1PP5/6K1 w - - f6f7 d7f7 b3f7 f4e2 g1f2 e2g3
8/8/p7/1P6/P7/2Nbk1p1/8/6K1 b - - e3d4 b5b6 d4c3 b6b7
3r3k/1p2b1pp/p1p3p1/7r/1P3p2/PB3q1P/1BP2N1K/4R1Q1 w - - e1e7 h5h3 f2h3 d8d2 g1f2 d2f2
3Q4/p4pkp/2B2bp1/8/1PP1Pp2/5n1b/P6P/7K w - - d8d3 h3g2 h1g2 f3e1 g2h1 e1d3
2rqk2r/3nppbp/3p1np1/1N6/8/2NBB2P/PPQ2Pb1/1K1RR3 b k - g2f3 b5d6 e7d6 e3b6 d8e7 e1e7`.split('\n'),
  mateIn3: `2r3k1/5pp1/4p3/p1Pp4/3q1P2/1Q4Pp/PR2B2P/7K w - - e2g4 d4e4 b3f3 e4e1 f3f1 e1f1
8/6k1/2P3p1/7p/R6K/1P3r2/P1R4P/6r1 w - - c6c7 g6g5 h4h5 f3h3 a4h4 h3h4
r4n1k/1b1n1QP1/p3p1P1/3pq3/Npp3P1/8/PPP5/1K3R2 b - - e5g7 f1h1 f8h7 h1h7 g7h7 f7h7
2r3k1/1p1RR2p/6p1/8/3B4/3n1b2/PK3P1P/8 w - - b2b3 f3d1 b3a3 c8a8 d4a7 a8a7
5rk1/5ppp/1p4r1/p3PQ2/3R4/2P2R1P/qP4P1/6K1 b - - a2b2 f5f7 f8f7 d4d8 f7f8 f3f8
r5k1/1b3pp1/4p2p/bN1p2q1/3p4/3B1P2/1P3P1P/Q1R2K2 b - - a5d2 a1a8 b7a8 c1c8 g5d8 c8d8
7k/ppp3pp/4pn2/1QP2p1P/4q3/3R4/PP3r2/K2B4 b - - e4e5 d3d8 f6g8 d8g8 h8g8 b5e8
r3k2r/2pn1p2/pp2pP2/2q5/2P3p1/1P2b1P1/PBQ1N1KP/R4R2 w kq - c2e4 h8h2 g2h2 c5h5 h2g2 h5h3
1k1r4/p1p2q2/PpQ5/7p/1P1P1PnP/6r1/6P1/R1R3K1 b - - f7d5 c6c7 b8a8 c7c8 d8c8 c1c8
5qk1/1b3p2/pp1p1Br1/3PnN1p/PP2Q1pP/6P1/2B2RK1/8 b - - g6f6 f5e7 f8e7 e4h7 g8f8 h7h8
r1kq1b1r/ppp5/3p2Q1/3P2N1/4P1n1/2NB4/PPP3P1/R4RK1 w - - g5f7 h8h1 g1h1 d8h4 h1g1 h4h2
2r3k1/5pB1/p2b4/1p1p4/1P2n3/P3P2P/3nNq2/1QRK2R1 b - - d2b1 c1c8 d6f8 c8f8 g8h7 f8h8
r1b2rk1/2Q2ppp/p1p1p3/2q1b3/1P6/2P4N/P5PP/1K1R1R2 b - - c5c3 c7f7 f8f7 d1d8 f7f8 f1f8
r4r2/pp3pBk/1qp2n2/8/2Bb4/2N2P1P/PPK2PR1/6R1 b - - f8g8 c4d3 f6e4 d3e4 f7f5 e4f5
4r2k/6pp/p4q2/1p1Q4/3pR3/5P2/PPP3P1/6K1 b - - e8e4 d5a8 e4e8 a8e8 f6f8 e8f8
8/5p2/1k4p1/p2p2P1/1p1P4/KPP3Q1/3q4/8 w - - c3b4 a5b4 a3a4 d2a2 a4b4 a2a5
5r1k/6bp/p1P3p1/1p1QP3/1P3q2/P7/1B4PP/3R2K1 w - - c6c7 f4f2 g1h1 f2f1 d1f1 f8f1
r3k3/1p1b1pnp/pq3p2/4p3/2B1P3/7K/P5PP/2RQ3R w q - h3g3 b6e3 d1f3 g7h5 g3h4 e3g5
r4q2/1k1p4/1p2p3/1Q2Pp1p/3P3P/b7/1PR5/K2R4 w - - d1c1 a3b2 a1b1 a8a1 b1b2 f8a3
r1b3k1/p3b1pp/1qp1p3/3nN3/3P4/8/PP4PP/RNB2Q1K b - - b6d4 f1f7 g8h8 f7e8 e7f8 e8f8
3r2k1/R4pbp/4p1p1/1Np5/2P1b3/5N1P/PP3PP1/2KB4 w - - a2a4 g7h6 f3g5 h6g5 f2f4 g5f4
3r2k1/1pp2ppp/8/1q6/5Q2/P3P3/3r1PPP/RR4K1 w - - f4c7 b5b1 a1b1 d2d1 b1d1 d8d1
3r1rk1/Q4ppp/4p3/8/8/3q3P/6P1/3R1R1K b - - d3e2 a7f7 f8f7 d1d8 f7f8 f1f8
6k1/1b3ppp/2p1r3/8/3Pp3/2r1P3/2B3PP/RR4K1 b - - c3c2 a1a8 b7a8 b1b8 e6e8 b8e8
3rr1k1/ppp4p/2n2p2/2P1q1p1/2Q1P3/P2p2P1/1P3PK1/4R2R b - - g8g7 h1h7 g7h7 c4f7 h7h8 e1h1
r2q1rk1/1b3ppp/8/Q1ppP3/1P2n3/2P2N2/P4bPP/RNB2K1R w - - a5d8 b7a6 b4b5 a6b5 c3c4 b5c4
3r2k1/2p2ppp/p5q1/1p2r3/8/2P2Q2/PP3PPP/3R1RK1 b - - d8d1 f3a8 d1d8 a8d8 e5e8 d8e8
1r1qrbk1/7p/4p1R1/4Bp2/2pPpP2/p6Q/1P4PP/4R1K1 b - - h7g6 h3h8 g8f7 h8h7 f8g7 h7g7
2kn3B/1pp4p/2bb4/8/1PBNPnpq/P7/5PP1/R3RQK1 w - - d4c6 f4e2 f1e2 h4h2 g1f1 h2h1
r4bkr/p1p3pp/1p3R2/2qPN3/8/5Q2/P4PPP/5RK1 b - - g7f6 f3g4 f8g7 g4e6 g8f8 e5d7
4rr1k/pp1R3p/2p1Q1p1/3n2B1/3P4/3B4/PPP2qPP/6RK w - - e6h3 f2g1 h1g1 e8e1 d3f1 e1f1
5r2/ppr2p1k/4p2p/3p4/6Q1/2P3RP/Pq3PPK/8 b - - f7f5 g4g6 h7h8 g6h6 c7h7 h6f8
r7/pp1R2k1/8/2q5/6bN/1P2P1P1/P7/5RK1 b - - g7h6 f1f6 h6g5 f6g6 g5h5 d7h7
r5rk/2q2p1p/1n1p1P1Q/2p1nNp1/ppPpPRN1/8/PP4PP/R5K1 b - - g5f4 h6g7 g8g7 f6g7 h8g8 g4f6
1r6/p1p2prp/2ppbp1k/8/4R3/1P1B1PNP/P1P2KP1/8 b - - b8g8 e4h4 h6g5 h4h5 g5f4 g3e2
8/p2kR2p/r4pp1/1p1p4/r4P2/P1P3P1/1K5P/4R3 b - - d7d6 e1e6 d6c5 e7c7 a6c6 e6c6
4rr1k/6pp/Q7/1pp5/3p3q/P2P4/1PP1RPPP/R5K1 w - - a1e1 h4f2 e2f2 e8e1 f2f1 e1f1
6k1/p4pp1/7p/3p4/1Q2nPq1/1Pr3P1/P3R1KP/4R3 w - - e2f2 c3g3 h2g3 g4g3 g2f1 g3f2
2Q5/6kp/6p1/8/5Q2/1P3PKP/3p2P1/4q3 w - - g3g4 h7h5 g4g5 e1e7 f4f6 e7f6
r1r5/5pk1/4p3/4PpP1/1PpP1n2/P4NKq/5P2/R1R1Q3 w - - g3f4 h3g4 f4e3 g4e4 e3d2 e4d3
8/p2N1Q1k/6pp/K2p4/1P1q4/6P1/P4PP1/2r5 b - - d4g7 d7f6 h7h8 f7e8 g7f8 e8f8
r3k3/ppp5/3p1n1p/4p3/7q/P2P2r1/1PP1QP1n/R1B3KR w q - f2g3 h4g3 e2g2 h2f3 g1f1 g3e1
r2q1r2/1pp1np1k/p2p1Qpp/4p3/4P2N/PP1PP3/1P4PP/R4RK1 b - - e7g8 f6f7 f8f7 f1f7 h7h8 h4g6
r6B/4nk2/p2p4/1p1q1PQ1/8/7P/P7/4R1K1 b - - a8g8 e1e7 f7f8 h8g7 g8g7 g5g7
2r4r/p1N3kp/p1qP2p1/3p4/6P1/5Q2/PPP4P/2K2R2 b - - h8f8 c7e6 g7h8 f3f8 c8f8 f1f8
8/1R1B3k/p2p3p/2pP4/2Pbp1PN/7K/6P1/4q3 b - - h7g8 d7e6 g8f8 h4g6 f8e8 b7b8
5B2/5Qpk/p6p/1p3n2/2n3PP/8/PPbq1P2/1KR5 w - - c1c2 d2d1 c2c1 c4d2 b1a1 d1c1
r5k1/pb1n2pp/1pp1r3/3p1p2/2PPn2q/P2BP3/1BQN1PPP/2R1R1K1 w - - c4d5 h4f2 g1h1 e4g3 h2g3 e6h6
2k5/1bp5/p7/1p5p/2PBpn2/1P5p/Pr3P1P/R1R2NK1 w - - d4b2 f4e2 g1h1 e4e3 f2f3 b7f3
5rk1/3R1ppp/1p6/3Q1R2/1P4P1/1n2P1K1/5PP1/6rq b - - b3c1 d5f7 f8f7 d7d8 f7f8 f5f8
rnk4N/pp1bp1b1/2p4p/6p1/2B2n1B/2qP1N1P/P2R1PP1/4KQ1R w K - h8g6 c3c1 d2d1 g7c3 f3d2 c3d2
r4b1r/pp1n2k1/1q2p1pp/3p4/3P1Q1B/2P2P1P/PP3P2/2KR2R1 b - - f8d6 g1g6 g7g6 d1g1 g6h7 f4f7
5r1k/1pp3p1/1p3r1p/3B4/3P2Qn/P1P3N1/1P1q2PP/R3R2K w - - g3h5 d2e1 a1e1 f6f1 e1f1 f8f1
r2q2r1/1p3ppk/1pp1b2p/5N1P/2ppPQ1P/P7/1P3P2/5KRR b - - c4c3 g1g7 g8g7 f4h6 h7g8 h6g7
4rrk1/2BRQ1pp/pp4p1/8/2P5/8/Pq3PPP/5RK1 w - - e7d6 b2f2 f1f2 e8e1 f2f1 e1f1
3N4/3R1p2/1pp2kpp/3p4/1rn2P2/6PK/7P/8 b - - g6g5 d7f7 f6g6 f4f5 g6h5 g3g4
r4rk1/pp4p1/1np1p1P1/4q1PR/5p2/4BP2/PPQ5/R4K2 b - - e5e3 h5h8 g8h8 c2h2 h8g8 h2h7
7k/p2q1p1p/2p3pB/3p2Pn/1b1P4/1PN1QP2/2P3K1/8 b - - b4c3 e3e5 h8g8 e5b8 d7e8 b8e8
6k1/R5P1/4pr2/1p1bN3/3P1P2/8/1P3RPK/2r5 w - - g2g4 f6h6 h2g3 c1g1 f2g2 g1g2
4rr1k/1p4p1/p4q1p/8/P7/1QP5/1P2RPPP/4R1K1 w - - b3c2 f6f2 e2f2 e8e1 f2f1 e1f1
1k1r3r/6p1/RPQ5/2b5/6n1/6Pb/1BP1P3/1N2R1KB w - - e2e3 c5e3 e1e3 d8d1 e3e1 d1e1
2r2rk1/5ppp/p2R4/1p1Q4/4P3/P6P/1q4P1/5R1K b - - c8c1 d5f7 f8f7 d6d8 f7f8 d8f8
r1b2r2/p4p1k/1q2pBp1/4P2P/3pnP2/8/PP1Q4/R3KB1R b KQ - e4d2 h5g6 h7g6 f1d3 d2e4 d3e4
8/R7/8/4n1kp/2P5/1P5P/P1r2KP1/8 w - - f2g3 h5h4 g3h2 e5f3 h2h1 c2c1
1rb2k1r/p4ppp/1pB1pn2/3p4/4P3/6Q1/q1PN2PP/5RK1 b - - a2c2 g3d6 f8g8 d6d8 f6e8 d8e8
2r2rk1/3R1ppp/p3p3/1p2q3/2p5/P1P2Q1P/1P3RP1/6K1 b - - c8c7 f3f7 f8f7 d7d8 f7f8 f2f8
2r2rk1/1R6/p6p/3P3Q/P1P1p3/5pqP/6P1/2R4K w - - c1g1 f3g2 g1g2 f8f1 g2g1 f1g1
r4rk1/p5p1/1p1bR3/1P1p1QBp/8/7P/1q3PP1/4R1K1 w - - f5d5 b2f2 g1h1 f2f1 e1f1 f8f1
2r3k1/2B2ppp/2Q1pq2/2Pp4/2b5/2P5/1r3PPP/R4RK1 w - - a1a8 f6f2 f1f2 b2b1 f2f1 b1f1
r3r1k1/p3Qp1p/6pb/2B1R3/q7/2P2N2/P4PPP/RN4K1 w - - e7b7 a4d1 f3e1 d1e1 e5e1 e8e1
4r3/pp1bNp1k/2nb1Pp1/8/2Q4P/1P2KP2/P1P3q1/8 b - - c6e7 c4f7 h7h6 f7g7 h6h5 g7h7
8/1p3p1p/8/1R1P1p2/2P2k2/1P5P/1P1r2P1/7K w - - b5b7 f4g3 b7e7 d2d1 e7e1 d1e1
r4r2/p4p1k/1p3P2/2p5/3pNnK1/4b3/PPB5/5R2 b - - f8g8 e4g5 h7h6 f1h1 f4h5 h1h5
3rr1kn/4bp2/p4n1Q/1pqNpPNB/4P3/6P1/PPP3KP/4R3 b - - d8d5 h5f7 h8f7 h6g6 g8h8 g5f7
r5k1/p5r1/5P2/4N2Q/3P4/2P3Pp/1P3R1P/4q1K1 w - - f2f1 g7g3 h2g3 e1g3 g1h1 g3g2
5r2/1p6/p7/P1p1k3/2B1P1Q1/3P2P1/1PP2rK1/7R w - - g2g1 f2f1 g1h2 f8f2 h2h3 f1h1
3r2k1/pp4r1/7p/5R2/2P1n3/7N/PP5P/5R1K w - - h3f4 e4f2 f1f2 d8d1 f2f1 d1f1
r1bqr2k/pp4bp/6n1/2pB1pPR/2Pp4/P2P1Q2/1P3P2/RNBK4 b - - f5f4 h5h7 h8h7 f3h5 g7h6 h5h6
7r/p5R1/4p3/3b1kR1/2pP4/PpP2P2/1P3KP1/1r6 b - - f5f6 g5g6 f6f5 g2g4 f5f4 g7f7
2kr3r/Qpp2pp1/3p4/1q6/4Pp2/5B2/PPP5/R5K1 b - - b5b2 f3g4 f7f5 g4f5 d8d7 a7a8
r3qrk1/1ppb2pB/1p1p4/3Pn1B1/5p2/P4P2/1P3KP1/R6Q b - - g8f7 h1h5 g7g6 h7g6 e5g6 h5h7
8/2R1NBpk/1r5p/p2p3P/3P4/4P3/1r3PP1/1b4K1 b - - b6b7 f7g6 b1g6 h5g6 h7h8 c7c8
5k1r/1pQnp1b1/p1p5/5b2/3P4/2N5/PPP2PPr/R1B2RK1 w - - f2f3 g7d4 c1e3 d4e3 f1f2 h2h1
1k4r1/3n1p1p/1p1p2q1/1P6/3P1Q2/5B2/P3r1PP/2R2RK1 w - - c1c6 e2g2 g1h1 g2g1 f1g1 g6g1
r1b1kb1r/2p2ppp/5n2/p5N1/2Q5/8/PPP2PqP/RNB1KR2 b Qkq - c8a6 c4f7 e8d8 g5e6 d8c8 f7c7
2r4k/b4p1p/p3bp2/1p1p1N2/1P2pPP1/2q1P1RQ/P3B2K/8 b - - c8g8 h3h7 h8h7 g3h3 h7g6 h3h6
r3k2r/1p2n1pp/1qp1Qb2/pP1p3B/P2P4/2P3P1/5K2/RN5b b kq - e8d8 e6d6 d8c8 h5g4 e7f5 g4f5
r5k1/2p2pb1/6p1/1p1Q1bNp/p3p2P/2q1P1B1/P1KRBPP1/8 w - - c2d1 c3a1 d1c2 a1b2 c2d1 b2b1
r5k1/2B2p1p/1QB1r1p1/8/8/5N2/4qPPP/5RK1 w - - f3d4 e2f1 g1f1 a8a1 b6b1 a1b1
8/8/4Q2p/3p2pk/3P2P1/2q1P2P/5n1K/8 b - - f2g4 h3g4 h5h4 e6h6 h4g4 h6h3
5rk1/5p1p/p4Bp1/1p1q2P1/8/3P2KQ/PPP2R2/4r3 b - - f8e8 h3h7 g8h7 f2h2 h7g8 h2h8
2r3k1/1Q3ppp/2r1p3/3p4/2q1n2P/4B1P1/5PB1/2R3K1 b - - c4a4 b7c8 c6c8 c1c8 a4e8 c8e8
2R5/5k1p/3r4/3p3q/P5p1/1P2PpP1/3Q1PbP/3R2KB w - - d2d4 h5h2 g1h2 d6h6 h2g1 h6h1
2R5/5rkp/1p3p2/6pP/3pP3/p2P3Q/6PK/3q4 b - - g5g4 h5h6 g7g6 c8g8 f7g7 g8g7
r3k2r/p1pn1ppp/b1N5/3P4/8/4P1P1/PPK5/3R3R b kq - e8g8 c6e7 g8h8 h1h7 h8h7 d1h1
r4rk1/pp4pp/3q2p1/2np4/1B2n1P1/P3P2P/1P2NPK1/2RQ1R2 w - - e2d4 f8f2 f1f2 d6g3 g2f1 g3f2
3r2k1/2p3pp/2r2p2/4b3/3B4/PK2P2P/5PP1/R2R4 w - - d4e5 d8b8 b3a2 c6c2 e5b2 c2b2
1r5r/p4pk1/P3p1p1/1pQp4/3P2P1/2P2R1P/1P1q2K1/R7 w - - g2g3 h8h3 g3h3 b8h8 h3g3 d2h2
2r3k1/1p4p1/4p1QP/pb1pP3/4n3/P7/1Pq1N3/1K1R1B1R w - - b1a2 b5c4 a2a1 c2d1 e2c1 d1c1
7R/2q1k3/4P3/1p3Q2/8/pP6/1KP2P2/6r1 w - - b2a2 g1a1 a2a1 c7c3 a1b1 c3b2
3r2k1/p3Q1p1/4pp2/7R/8/P2rRq2/5P2/5K2 b - - d3e3 e7d8 g8f7 d8d7 f7g6 d7e8
6Q1/p3kp2/1p6/4B2p/2KPp2P/3q4/PP6/R7 w - - c4b4 a7a5 b4a4 d3c4 b2b4 c4b4
1rb1kb1r/1p3ppp/p7/1N6/8/2P2N2/P4PPP/2KRR3 b k - f8e7 b5c7 e8f8 d1d8 e7d8 e1e8
1Q6/5ppk/3r3p/P3p3/2q5/8/3r1PPP/R4RK1 w - - f1c1 c4c1 a1c1 d2d1 c1d1 d6d1
1br3k1/5pp1/p6p/1p1p4/6n1/1QB1PN1q/PP2BP2/3R2K1 w - - b3d5 b8h2 f3h2 h3h2 g1f1 h2f2
2kr4/5Rp1/1q2P1p1/4Q3/p1p5/P7/1PP5/2K5 w - - c1b1 d8d1 b1a2 b6b3 c2b3 c4b3
r5k1/pppbq1pp/4pr2/2b1Nn2/5P2/3B4/PPP3PP/R1BQ1R1K w - - e5d7 f5g3 h2g3 f6h6 d1h5 h6h5
3k1r2/Q1p3q1/1pP1p3/3p1nP1/P2P1P2/2PR1Kp1/4P2r/5R2 b - - g7g6 a7b8 d8e7 b8c7 e7e8 c7d7
5R2/8/1b3kpp/5p2/2B5/6KP/1r6/8 b - - f6g5 h3h4 g5h5 f8f5 g6g5 c4f7
2k5/ppq2p2/2p1pp1r/8/PP1P1b2/2P2B2/4QPP1/R4R1K w - - h1g1 f4h2 g1h1 h2g1 f3h5 c7h2
r1r3k1/p1R2ppp/bp6/3QP3/8/4qP2/6PP/2R4K b - - c8c7 d5a8 a6c8 a8c8 c7c8 c1c8
8/6p1/8/Pb2p1kp/8/R4K2/4r3/R7 w - - a5a6 e5e4 f3g3 h5h4 g3h3 b5d7
rn2k1nr/3p2Q1/2p1R2p/4N3/4P3/1pP1B3/3K1PPP/5q2 b kq - d7e6 g7f7 e8d8 e3b6 d8c8 f7c7
7k/1pq1b1pp/2n1Q3/1p1p3R/3P4/5PP1/rPP5/1K1R4 b - - c7a5 h5h7 h8h7 d1h1 e7h4 h1h4
k5r1/1p1q4/1p4rp/p2p4/P2P2Qp/1R2b2P/R1P2PP1/6K1 w - - g4d7 g6g2 g1f1 g2f2 f1e1 g8g1
r1q5/k1p3b1/RnQ4p/3P2p1/2N1r3/2P1n3/1P3PPP/5RK1 b - - c8a6 c6c7 a6b7 f1a1 b6a4 a1a4
1nkr1b1r/Qq4p1/1Ppp1n2/4pP2/4P2p/2N1B3/6PP/R4RK1 b - - h4h3 a7b7 c8b7 a1a7 b7c8 a7c7
r3k2r/1p1n1pp1/p1p2nb1/3p3p/3N3P/PP1P1Nq1/1B2P1B1/2RQK2R w Kkq - e1f1 f6g4 d1e1 g4e3 f1g1 g3g2
5rk1/bp3rpp/8/p1pQ4/3P4/P3R1NP/1q4P1/5R1K b - - b2d4 d5f7 f8f7 e3e8 f7f8 f1f8
1k2r1r1/ppp2Q2/1q1b4/3P4/7P/1P3RPK/P7/4R3 b - - e8f8 f7f8 g8f8 f3f8 d6f8 e1e8
rn2kbr1/ppp1qp1p/4p1p1/6N1/2BP1Q2/B1P5/P4P1P/R3K2b b Qq - e7a3 f4f7 e8d8 g5e6 d8c8 f7c7
r4nk1/pp3pp1/2pb2B1/3p1qB1/3Pr3/4P1P1/PP3P1Q/R4K1R b - - f8g6 h2h7 g8f8 h7h8 g6h8 h1h8
5r1k/5prp/1p1N1Q2/p7/1P2p3/P2n2q1/2B4R/5R1K w - - d6f5 d3f2 h2f2 g3h3 f2h2 h3f1
8/8/6p1/PR3p2/1P3k2/7P/r5P1/7K w - - h3h4 f4g3 b5d5 a2a1 d5d1 a1d1
5rk1/5p2/1p3Qn1/p1pqr3/3p4/P2P2R1/1PP5/5RK1 b - - e5e6 g3g6 f7g6 f6f8 g8h7 f1f7
5rk1/2p2q2/1p1p2p1/p2P4/2PR4/P1B4Q/KP3r1P/8 b - - f2f3 h3h8 g8h8 d4h4 h8g8 h4h8
5rk1/4Qp2/p2P1Ppp/1p6/2p2P1q/P7/7P/6RK b - - h4f4 g1g6 g8h7 g6g7 h7h8 e7f8
r5k1/1b2rppp/p7/1p3Q2/3q4/2N5/PP4PP/4RR1K b - - a8e8 f5f7 e7f7 e1e8 f7f8 f1f8
r2q2rk/2p1b1pp/n1p1PpQ1/p2p1P2/8/5R2/PPPN2PP/R1B3K1 b - - d8e8 g6h7 h8h7 f3h3 e8h5 h3h5
rn3bkr/ppp3pp/5n2/8/3q2PP/5Q2/PPPP4/RNB1KR2 b Q - d4g4 f3b3 f6d5 b3d5 g4e6 d5e6
r4nk1/pp4pp/4p2r/3pP1q1/2pP4/2P4R/PPB2QPP/5RK1 b - - h6h3 f2f7 g8h8 f7f8 a8f8 f1f8
1k4r1/ppp2p1p/3p4/3N1Q2/2P1P3/1P1Bq3/P4r1P/1K1R4 w - - f5d7 e3d3 d1d3 g8g1 d3d1 g1d1
r4k2/pp1Q2pr/2p2R2/2b2p2/4p3/6q1/PP4BP/3R3K b - - f8g8 d7d8 a8d8 d1d8 c5f8 f6f8
7k/3b2pP/5pP1/3p1P2/p1pP4/q3P1Q1/2P1B3/2K5 w - - c1d1 a3a1 d1d2 c4c3 d2d3 d7b5
6k1/2r4p/5Pp1/5bP1/3pB3/qPr1bN2/P3Q3/1K1R3R w - - e4f5 c3c1 d1c1 c7c1 h1c1 a3c1
2Q5/1p3kp1/3p2p1/1Q1Pp3/2N1n3/P7/K1q5/8 w - - b5b2 e4c3 a2a1 c2d1 b2c1 d1c1
1n3r1k/4r1pp/p4q2/2p5/3N2Q1/8/P4PPP/2R2RK1 w - - c1c5 f6f2 f1f2 e7e1 f2f1 e1f1
r1b2rk1/pp2Q1p1/4p1p1/8/8/1P2P3/P1qNKPP1/R6R b - - b7b6 h1h8 g8h8 e7f8 h8h7 a1h1
8/4R1p1/p5kp/8/2nrN1PP/8/5P2/6K1 b - - a6a5 h4h5 g6h7 e4f6 h7h8 e7e8
5rk1/2p3p1/3qp2n/1p2N1Q1/4Pn2/2P3N1/6PP/5R1K w - - f1f4 d6d1 g3f1 d1f1 f4f1 f8f1
8/5r1k/7p/p1PQ2p1/1P1Bp1PK/P1P2b1P/5R2/6q1 w - - h4h5 f3g4 h3g4 g1h1 f2h2 h1h2
r7/pb3rk1/1p6/8/1PP1n3/4B3/P4PPP/3R2RK w - - f2f3 e4g3 h2g3 a8h8 e3h6 h8h6
6r1/pp1Rk2p/2p5/2P2p2/6b1/r5P1/P2R1K1P/8 b - - e7f6 d2d6 f6g5 h2h4 g5h5 d7h7
r4rnk/1p5p/p1p1bq2/2Pp1Pb1/PP4pN/3P2Bn/2Q1P1BP/1R1N1R1K w - - f5e6 f6f1 g2f1 f8f1 h1g2 f1g1
rr4k1/5ppp/p1R1p3/P7/1p1qP3/6QP/1P4P1/2R4K b - - d4e4 g3b8 a8b8 c6c8 b8c8 c1c8
r5k1/pppR1r1p/2n3pQ/2q2B2/8/1P4P1/PBP2b1P/R6K w - - d7f7 c5d5 f5e4 d5e4 f7f3 e4f3
3q1r1k/4b1np/2pp3R/p4Pp1/4P3/PB6/1B6/2KR4 b - - d8b6 h6h7 h8h7 d1h1 g7h5 h1h5
8/8/3p2k1/1P1P2pp/4q3/6PK/1P1Q3P/8 w - - b5b6 g5g4 h3h4 e4e7 d2g5 e7g5
rn1R1bk1/1p3ppp/p2N4/4PQ2/1q3P2/6P1/PP5P/2K4b b - - h1d5 d8f8 g8f8 f5c8 f8e7 d6f5
5rk1/p5pp/2pN2b1/2PpR3/1r3p2/1P3QPq/P4P1P/4R1K1 b - - f4g3 f3f8 g8f8 e5e8 g6e8 e1e8
3r1q1k/p5p1/1b2Q2p/8/2B5/8/P1P2PPP/5RK1 w - - c4b3 f8f2 f1f2 d8d1 e6e1 d1e1
k2r4/1p1qpp1p/R2p4/P2r1p2/8/1R6/1PP2PPP/5QK1 b - - b7a6 f1a6 d7a7 a6c6 a7b7 c6b7
1r3rk1/p4ppp/1B6/4q3/8/1B6/PPP2QPP/2KR4 b - - b8b6 f2f7 f8f7 d1d8 e5e8 d8e8
1k2r2r/p7/1p6/5Q2/1P5q/6N1/P4PP1/2R2RK1 w - - f1e1 h4h2 g1f1 h2h1 g3h1 h8h1
r5k1/3bQ1pp/3pp3/p1p5/4P3/2NP3P/1q4P1/5R1K b - - b2c3 e7f7 g8h8 f7f8 a8f8 f1f8
2kr4/1p3Rb1/p6p/8/P7/8/4qQKP/3R4 b - - e2d1 f2c5 c8b8 c5c7 b8a7 c7b7
7r/1p2kppp/5n2/pQ6/PbP1p3/5qP1/1PB2P1P/3R1K2 b - - e4e3 b5e5 e7f8 d1d8 f6e8 d8e8
5rk1/1pp3pp/3p1q2/3P4/2P5/3b3P/r3NPP1/2RQK2R w K - d1d3 f6f2 e1d1 f2f1 h1f1 f8f1
2r3k1/5pp1/p6p/8/1p1p4/P2P3N/KPq2Q1P/2nR3R w - - d1c1 b4b3 a2a1 c2c1 h1c1 c8c1
r7/4Nkpp/5r2/3p4/p3p2q/4P3/PP1BQbPP/R4R1K w - - e7d5 h4h2 h1h2 f6h6 e2h5 h6h5
2k4r/pbp2pp1/8/2b1P2n/4q2p/3P4/PPP3PP/RN1Q1R1K w - - d3e4 h5g3 h2g3 h4g3 d1h5 h8h5
8/4Rp1p/p4p2/1bP3k1/1P6/P2rK1P1/5P1P/R7 w - - e3e4 f6f5 e4e5 f7f6 e5e6 b5c4
r1r3k1/1p4pp/1p2Qp2/8/2PR4/P1q5/5PPP/3R2K1 b - - g8h8 e6c8 a8c8 d4d8 c8d8 d1d8
8/1kq5/7p/6pP/3QP1P1/5p2/7K/8 w - - h2g1 c7g3 g1f1 g3g2 f1e1 g2e2
2QN1rk1/3Q1ppp/1p2p3/2qb4/r4P2/7P/6PK/8 b - - c5f2 d7f7 f8f7 d8e6 f7f8 c8f8
r4rk1/2p1bpp1/p1Pp3p/1p6/4P1q1/6P1/PPBNnP1K/R1BQRbN1 w - - e1e2 g4h5 g1h3 h5h3 h2g1 h3g2
5bk1/2B1n3/R2pN1r1/1P1Pp3/4n1p1/5p2/6PP/5BK1 w - - a6a8 f3f2 g1h1 e4g3 h2g3 g6h6
4rr2/pp1R2k1/4Qp1p/6p1/8/6P1/PP3qP1/1K5R b - - g7g6 h1h6 g6h6 e6h3 h6g6 h3h7
3k4/1p3Q1p/p2R1pr1/5N2/2n1P3/8/PP3qPP/7K b - - c4d6 f7e7 d8c8 f5d6 c8b8 e7b7
3q2kR/5pb1/3p4/3PpN2/2P1P3/rn3PP1/3QK3/7R b - - g7h8 h1h8 g8h8 d2h6 h8g8 h6g7
6k1/3n1r1p/p2p2pB/1ppP4/8/3P3P/q1P1Q1P1/5R1K b - - a2d5 e2e8 d7f8 e8f8 f7f8 f1f8
8/p5pk/7p/1PN5/P3p2K/4Pr2/1P3Pr1/2R2R2 w - - c5e4 g7g5 e4g5 h6g5 h4h5 f3h3
5Qk1/pbr2p1p/1p6/1Bn2p1n/4P3/P4P2/1B4PP/3R2K1 b - - g8f8 d1d8 f8e7 d8e8 e7d6 b2e5
6k1/3b3p/p2p1P2/2q4p/1prNP3/8/PPPQ4/2K3N1 b - - c5d4 d2g5 g8f7 g5g7 f7e6 g7e7
r5k1/pp3rb1/1q1nb3/4B2p/3QP2P/P1p2P2/1PPNB3/2K3RR w - - e5g7 b6b2 c1d1 b2a1 d2b1 a1b1
r6k/2pnqrNp/3pp2Q/8/p2P4/P5R1/1Pp2P1P/2K3R1 b - - a8g8 h6h7 h8h7 g3h3 e7h4 h3h4
2qr2k1/p5pp/1p4r1/3N4/3Qp3/8/PP1RBPK1/3R4 w - - g2f1 c8h3 f1e1 g6g1 e2f1 h3f1
1k5r/p3b3/1p1p1p2/3PpQp1/2p1P1B1/6B1/P1qNKP2/3R4 w - - f5d7 c2d3 e2e1 h8h1 d2f1 h1f1
6q1/1b3p1k/N4p1p/1p2P3/8/2N4r/PP3bQP/R3R2K w - - g2b7 h3h2 h1h2 g8g3 h2h1 g3h3
5rk1/1p3ppp/3Rp3/1p1pP2Q/8/5R2/1r4PK/2q5 b - - c1d1 h5f7 f8f7 d6d8 f7f8 f3f8
1kr3nr/ppp2p1p/3b2p1/3P2B1/6Q1/2N3P1/PP3P1q/2KRR3 b - - h2h5 g4c8 b8c8 e1e8 c8d7 e8d8
5rk1/prp2ppp/N1p5/4PQ2/4p3/8/2q3PP/3R1RK1 b - - b7b2 f5f7 f8f7 d1d8 f7f8 f1f8
5rk1/p1p4p/3rp1p1/2Q5/4P3/8/PBPq1PPP/5RK1 w - - c5c7 d2f2 f1f2 d6d1 f2f1 d1f1
5rk1/pp3r1B/3pQ3/2pP2N1/2P5/1P6/P6P/3q1n1K b - - g8g7 e6g6 g7h8 g5f7 f8f7 g6g8
r4rk1/pp3pp1/3p4/3P2N1/3Q4/7R/P4PK1/4q3 b - - f7f6 h3h8 g8h8 d4h4 h8g8 h4h7
8/1R4pp/p1R2p2/k1p2P2/8/P3b1r1/KP6/7r b - - h1c1 b2b4 c5b4 a3b4 a5a4 c6a6
1r4k1/5p1p/QR3p1B/4n1p1/2P5/3P2Pq/4PP2/6K1 b - - b8b6 a6a8 b6b8 a8b8 h3c8 b8c8
5rk1/pR3Rpp/8/8/4p1Q1/3nq2P/6PK/8 b - - f8f7 b7b8 f7f8 g4e6 g8h8 b8f8
r1b1k2r/ppp2Npp/8/3pp3/2Bn3q/6n1/PPPP3P/RNB2QKR w kq - h2g3 h4g3 f1g2 d4f3 g1f1 g3e1
r3r1k1/3n1ppp/2pbb3/3pN1P1/1p1P1P2/2N1B2P/1PQ5/qBKR3R b - - b4c3 c2h7 g8f8 h7h8 f8e7 e5c6
r5k1/p4R1p/4P1p1/8/7q/1PN5/P1P1B1Pb/3R3K w - - f7f3 h2g3 h1g1 h4h2 g1f1 h2h1
5rk1/pp2Rppp/2q5/8/3r4/1P5P/5QP1/5RK1 b - - c6b6 f2f7 f8f7 e7e8 f7f8 f1f8
3q2k1/5p2/bn1p1n1Q/2pP2N1/2P5/3B3P/5PP1/6K1 b - - a6c4 d3h7 f6h7 h6h7 g8f8 h7f7`.split('\n')
};
