package auth_service.security;

import auth_service.entity.User;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Service;
import io.jsonwebtoken.Claims;

import javax.crypto.SecretKey;
import java.util.Date;

@Service
public class JwtService {

    private static final String SECRET_KEY =
            "mySuperSecretKeyForJwtGeneration123456789";

    private final SecretKey key =
            Keys.hmacShaKeyFor(SECRET_KEY.getBytes());

    public String generateToken(User user) {

        return Jwts.builder()

                // User ID
                .subject(String.valueOf(user.getId()))

                // Custom claims
                .claim("username", user.getUsername())
                .claim("role", user.getRole().getName())

                // Issue time
                .issuedAt(new Date())

                // Expiration time (1 hour)
                .expiration(
                        new Date(
                                System.currentTimeMillis()
                                        + 3600000
                        )
                )

                .signWith(key)

                .compact();
    }
    // Verify JWT and return claims
public Claims verifyToken(String token) {

    return Jwts.parser()

            .verifyWith(key)

            .build()

            .parseSignedClaims(token)

            .getPayload();
}
// Extract user ID from JWT subject
public String extractUserId(String token) {
    return verifyToken(token).getSubject();
}

// Extract username from JWT claims
public String extractUsername(String token) {
    return verifyToken(token).get("username", String.class);
}

// Extract role from JWT claims
public String extractRole(String token) {
    return verifyToken(token).get("role", String.class);
}
}