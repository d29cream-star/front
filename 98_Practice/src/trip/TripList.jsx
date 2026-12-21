import { useEffect, useState } from "react";
import { getTrips } from "./TripApi";

export function TripList() {
  const [trips, setTrips] = useState([]);
  const [pageNo, setPageNo] = useState("");

  useEffect(() => {
    getTrips(1).then((res) => {
      //console.log(res.getTourAttrList.item);
      setTrips(res.getTourAttrList.item);
    });
  }, [pageNo]);

  return (
    <>
      <h2>해운대구 관광지 정보 조회 서비스</h2>
      <p>
        해운대구 관광지에 대한 관광지명, 주소, 문의전화, 소개 등의 정보를 조회할
        수 있는 페이지
      </p>
      {trips.map((trip) => (
        <article key={trip.trrsrtNm}>
          <h3>
            <a onClick={() => (navi = `/trips.${trip.trrsrtNm}`)}>
              {trip.trrsrtNm}
            </a>
          </h3>
          <p>{trip.address}</p>
          <img src={trip.file_url} alt="전경" />
        </article>
      ))}
    </>
  );
}
